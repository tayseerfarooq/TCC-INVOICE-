import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import prisma from '../../config/database';
import { authMiddleware } from '../../middleware/auth';
import { requireRole } from '../../middleware/rbac';
import { auditLog } from '../../middleware/audit';
import { NotFoundError, ForbiddenError, BadRequestError } from '../../utils/errors';
import { env } from '../../config/env';

const router = Router();
router.use(authMiddleware);

// ─── File Upload Config ───
const UPLOAD_DIR = path.resolve(env.UPLOAD_DIR);

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname);
        const safeName = `${uuidv4()}${ext}`;
        cb(null, safeName);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
    fileFilter: (_req, file, cb) => {
        const allowedMimes = [
            'application/pdf',
            'image/jpeg',
            'image/png',
            'image/webp',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/plain',
        ];
        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new BadRequestError(`File type not allowed: ${file.mimetype}`));
        }
    },
});

// ─── Validation ───
const uploadMetadataSchema = z.object({
    clientId: z.string().uuid(),
    serviceId: z.string().uuid().optional(),
    title: z.string().min(1),
    category: z.enum(['LEGAL', 'COMPLIANCE', 'INVOICE', 'OTHER']).default('OTHER'),
});

// ─── GET /api/documents ─── (Admin: all, Client: own only)
router.get('/', async (req: Request, res: Response) => {
    const where: any = {};

    if (req.user!.role === 'CLIENT') {
        if (!req.user!.clientId) throw new ForbiddenError('No client associated');
        where.clientId = req.user!.clientId;
    } else if (req.query.clientId) {
        where.clientId = req.query.clientId;
    }

    const documents = await prisma.document.findMany({
        where,
        orderBy: { uploadedAt: 'desc' },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
            service: { select: { id: true, title: true } },
            uploader: { select: { id: true, name: true } },
        },
    });

    // Convert BigInt to number for JSON serialization
    const data = documents.map((doc) => ({
        ...doc,
        fileSizeBytes: Number(doc.fileSizeBytes),
    }));

    res.json({ success: true, data });
});

// ─── POST /api/documents/upload ───
router.post('/upload', upload.single('file'), auditLog('document.upload'), async (req: Request, res: Response) => {
    if (!req.file) throw new BadRequestError('No file uploaded');

    const metadata = uploadMetadataSchema.parse(req.body);

    // Client scope: can only upload to their own client record
    if (req.user!.role === 'CLIENT' && req.user!.clientId !== metadata.clientId) {
        // Delete the uploaded file
        fs.unlinkSync(req.file.path);
        throw new ForbiddenError('Cannot upload to another client');
    }

    const document = await prisma.document.create({
        data: {
            clientId: metadata.clientId,
            serviceId: metadata.serviceId || null,
            uploadedBy: req.user!.userId,
            title: metadata.title,
            fileKey: req.file.filename,  // Stored filename (UUID-based)
            fileName: req.file.originalname,
            mimeType: req.file.mimetype,
            fileSizeBytes: BigInt(req.file.size),
            category: metadata.category,
        },
    });

    res.status(201).json({
        success: true,
        data: {
            ...document,
            fileSizeBytes: Number(document.fileSizeBytes),
        },
    });
});

// ─── GET /api/documents/:id/download ───
router.get('/:id/download', auditLog('document.download'), async (req: Request, res: Response) => {
    const document = await prisma.document.findUnique({
        where: { id: req.params.id },
    });

    if (!document) throw new NotFoundError('Document not found');

    // Client scope
    if (req.user!.role === 'CLIENT' && req.user!.clientId !== document.clientId) {
        throw new ForbiddenError('Access denied');
    }

    const filePath = path.join(UPLOAD_DIR, document.fileKey);

    // ─── Path traversal guard: ensure resolved path stays within UPLOAD_DIR ───
    const resolvedPath = path.resolve(filePath);
    const resolvedUploadDir = path.resolve(UPLOAD_DIR);
    if (!resolvedPath.startsWith(resolvedUploadDir + path.sep)) {
        throw new ForbiddenError('Invalid file path');
    }

    if (!fs.existsSync(resolvedPath)) {
        throw new NotFoundError('File not found on disk');
    }

    res.setHeader('Content-Type', document.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${document.fileName}"`);
    res.sendFile(resolvedPath);
});

// ─── DELETE /api/documents/:id ─── (Admin only)
router.delete('/:id', requireRole('ADMIN'), auditLog('document.delete'), async (req: Request, res: Response) => {
    const document = await prisma.document.findUnique({
        where: { id: req.params.id },
    });

    if (!document) throw new NotFoundError('Document not found');

    // Delete file from disk
    const filePath = path.join(UPLOAD_DIR, document.fileKey);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }

    await prisma.document.delete({ where: { id: req.params.id } });

    res.json({ success: true, message: 'Document deleted' });
});

export default router;
