import { Router, Request, Response } from 'express';
import { z } from 'zod';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import prisma from '../../config/database';
import { authMiddleware } from '../../middleware/auth';
import { requireRole } from '../../middleware/rbac';
import { NotFoundError } from '../../utils/errors';
import { env } from '../../config/env';

const router = Router();

// ─── Multer setup for blog cover images ───
const uploadDir = path.join(env.UPLOAD_DIR, 'blog');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, `blog-${uniqueSuffix}${ext}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (_req, file, cb) => {
        const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (allowed.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Only JPEG, PNG, WebP, and GIF images are allowed'));
        }
    },
});

// ─── Validation ───
const createBlogSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.string().min(1).optional(),
    excerpt: z.string().optional(),
    content: z.string().min(1, 'Content is required'),
    authorName: z.string().min(1, 'Author name is required'),
    isPublished: z.preprocess((v) => v === 'true' || v === true, z.boolean()).default(false),
});

const updateBlogSchema = z.object({
    title: z.string().min(1).optional(),
    slug: z.string().min(1).optional(),
    excerpt: z.string().optional(),
    content: z.string().min(1).optional(),
    authorName: z.string().min(1).optional(),
    isPublished: z.preprocess((v) => v === 'true' || v === true, z.boolean()).optional(),
});

// Helper: generate slug from title
function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 120);
}

// ═══════════════════════════════════════════
//  PUBLIC ENDPOINTS (no auth)
// ═══════════════════════════════════════════

// ─── GET /api/blog ─── List published posts
router.get('/', async (_req: Request, res: Response) => {
    const posts = await prisma.blogPost.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: 'desc' },
        select: {
            id: true,
            title: true,
            slug: true,
            excerpt: true,
            coverImage: true,
            authorName: true,
            publishedAt: true,
            createdAt: true,
        },
    });

    res.json({ success: true, data: posts });
});

// ─── GET /api/blog/post/:slug ─── Single published post
router.get('/post/:slug', async (req: Request, res: Response) => {
    const post = await prisma.blogPost.findUnique({
        where: { slug: req.params.slug },
    });

    if (!post || !post.isPublished) {
        throw new NotFoundError('Blog post not found');
    }

    res.json({ success: true, data: post });
});

// ═══════════════════════════════════════════
//  ADMIN ENDPOINTS (auth + ADMIN role)
// ═══════════════════════════════════════════

// ─── GET /api/blog/admin/all ─── All posts (including drafts)
router.get('/admin/all', authMiddleware, requireRole('ADMIN'), async (_req: Request, res: Response) => {
    const posts = await prisma.blogPost.findMany({
        orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: posts });
});

// ─── POST /api/blog ─── Create post
router.post('/', authMiddleware, requireRole('ADMIN'), upload.single('coverImage'), async (req: Request, res: Response) => {
    const data = createBlogSchema.parse(req.body);

    // Generate slug if not provided
    let slug = data.slug || slugify(data.title);

    // Ensure slug uniqueness
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) {
        slug = `${slug}-${Date.now()}`;
    }

    const post = await prisma.blogPost.create({
        data: {
            title: data.title,
            slug,
            excerpt: data.excerpt || null,
            content: data.content,
            coverImage: req.file ? req.file.filename : null,
            authorName: data.authorName,
            isPublished: data.isPublished,
            publishedAt: data.isPublished ? new Date() : null,
        },
    });

    res.status(201).json({ success: true, data: post });
});

// ─── PATCH /api/blog/:id ─── Update post
router.patch('/:id', authMiddleware, requireRole('ADMIN'), upload.single('coverImage'), async (req: Request, res: Response) => {
    const data = updateBlogSchema.parse(req.body);

    // Check post exists
    const existing = await prisma.blogPost.findUnique({ where: { id: req.params.id } });
    if (!existing) throw new NotFoundError('Blog post not found');

    const updateData: any = { ...data };

    // Handle cover image
    if (req.file) {
        // Delete old cover image if it exists
        if (existing.coverImage) {
            const oldPath = path.join(uploadDir, existing.coverImage);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        updateData.coverImage = req.file.filename;
    }

    // Handle slug change
    if (data.slug && data.slug !== existing.slug) {
        const slugExists = await prisma.blogPost.findUnique({ where: { slug: data.slug } });
        if (slugExists) {
            updateData.slug = `${data.slug}-${Date.now()}`;
        }
    }

    // Handle publish state changes
    if (data.isPublished === true && !existing.isPublished) {
        updateData.publishedAt = new Date();
    } else if (data.isPublished === false) {
        updateData.publishedAt = null;
    }

    const post = await prisma.blogPost.update({
        where: { id: req.params.id },
        data: updateData,
    });

    res.json({ success: true, data: post });
});

// ─── DELETE /api/blog/:id ─── Delete post
router.delete('/:id', authMiddleware, requireRole('ADMIN'), async (req: Request, res: Response) => {
    const post = await prisma.blogPost.findUnique({ where: { id: req.params.id } });
    if (!post) throw new NotFoundError('Blog post not found');

    // Delete cover image file
    if (post.coverImage) {
        const imgPath = path.join(uploadDir, post.coverImage);
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await prisma.blogPost.delete({ where: { id: req.params.id } });

    res.json({ success: true, message: 'Blog post deleted' });
});

export default router;
