import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { z } from 'zod';
import prisma from '../../config/database';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken, TokenPayload } from '../../utils/jwt';
import { authMiddleware } from '../../middleware/auth';
import { auditLog } from '../../middleware/audit';
import { BadRequestError, UnauthorizedError } from '../../utils/errors';

const router = Router();

// ─── Validation Schemas ───
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(1),
    role: z.enum(['ADMIN', 'CLIENT']).default('CLIENT'),
    clientId: z.string().uuid().optional(),
});

const refreshSchema = z.object({
    refreshToken: z.string().min(1),
});

// ─── POST /api/auth/login ───
router.post('/login', auditLog('user.login'), async (req: Request, res: Response) => {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
        throw new UnauthorizedError('Invalid credentials');
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
        throw new UnauthorizedError('Invalid credentials');
    }

    const payload: TokenPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
        clientId: user.clientId,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token hash in sessions
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
    await prisma.session.create({
        data: {
            userId: user.id,
            refreshTokenHash,
            ipAddress: req.ip || req.socket.remoteAddress || null,
            userAgent: req.headers['user-agent'] || null,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
    });

    res.json({
        success: true,
        data: {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                clientId: user.clientId,
            },
        },
    });
});

// ─── POST /api/auth/register (admin only — create users) ───
router.post('/register', authMiddleware, auditLog('user.register'), async (req: Request, res: Response) => {
    // Only admins can register new users
    if (req.user?.role !== 'ADMIN') {
        throw new UnauthorizedError('Only admins can create users');
    }

    const { email, password, name, role, clientId } = registerSchema.parse(req.body);

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
            name,
            role,
            clientId: clientId || null,
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            clientId: true,
            createdAt: true,
        },
    });

    res.status(201).json({
        success: true,
        data: user,
    });
});

// ─── POST /api/auth/refresh ───
router.post('/refresh', async (req: Request, res: Response) => {
    const { refreshToken } = refreshSchema.parse(req.body);

    // Verify the JWT itself
    let payload: TokenPayload;
    try {
        payload = verifyRefreshToken(refreshToken);
    } catch {
        throw new UnauthorizedError('Invalid refresh token');
    }

    // Check if session exists
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
    const session = await prisma.session.findFirst({
        where: {
            userId: payload.userId,
            refreshTokenHash,
            expiresAt: { gt: new Date() },
        },
    });

    if (!session) {
        throw new UnauthorizedError('Session expired or revoked');
    }

    // Re-fetch user to get current state
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user || !user.isActive) {
        throw new UnauthorizedError('User is deactivated');
    }

    // Rotate tokens
    const newPayload: TokenPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
        clientId: user.clientId,
    };

    const newAccessToken = generateAccessToken(newPayload);
    const newRefreshToken = generateRefreshToken(newPayload);
    const newHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex');

    // Delete old session, create new
    await prisma.session.delete({ where: { id: session.id } });
    await prisma.session.create({
        data: {
            userId: user.id,
            refreshTokenHash: newHash,
            ipAddress: req.ip || req.socket.remoteAddress || null,
            userAgent: req.headers['user-agent'] || null,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });

    res.json({
        success: true,
        data: {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        },
    });
});

// ─── POST /api/auth/logout ───
router.post('/logout', authMiddleware, auditLog('user.logout'), async (req: Request, res: Response) => {
    // Delete all sessions for this user
    await prisma.session.deleteMany({
        where: { userId: req.user!.userId },
    });

    res.json({ success: true, message: 'Logged out' });
});

// ─── GET /api/auth/me ───
router.get('/me', authMiddleware, async (req: Request, res: Response) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            clientId: true,
            isActive: true,
            createdAt: true,
            client: {
                select: {
                    id: true,
                    referenceId: true,
                    name: true,
                },
            },
        },
    });

    res.json({ success: true, data: user });
});

// ─── GET /api/auth/users (admin only — list all users) ───
router.get('/users', authMiddleware, async (req: Request, res: Response) => {
    if (req.user?.role !== 'ADMIN') {
        throw new UnauthorizedError('Only admins can list users');
    }

    const users = await prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            clientId: true,
            isActive: true,
            createdAt: true,
            client: {
                select: {
                    name: true,
                    referenceId: true,
                },
            },
        },
    });

    res.json({ success: true, data: users });
});

// ─── GET /api/auth/users/:id (admin only — view user details) ───
router.get('/users/:id', authMiddleware, async (req: Request, res: Response) => {
    if (req.user?.role !== 'ADMIN') {
        throw new UnauthorizedError('Only admins can view user details');
    }

    const user = await prisma.user.findUnique({
        where: { id: req.params.id },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            clientId: true,
            isActive: true,
            createdAt: true,
            updatedAt: true,
            client: {
                select: {
                    id: true,
                    name: true,
                    referenceId: true,
                },
            },
        },
    });

    if (!user) {
        throw new BadRequestError('User not found');
    }

    res.json({ success: true, data: user });
});

// ─── PATCH /api/auth/users/:id/password (admin only — reset user password) ───
const changePasswordSchema = z.object({
    newPassword: z.string().min(8, 'Password must be at least 8 characters'),
});

router.patch('/users/:id/password', authMiddleware, auditLog('user.password_reset'), async (req: Request, res: Response) => {
    if (req.user?.role !== 'ADMIN') {
        throw new UnauthorizedError('Only admins can reset passwords');
    }

    const { newPassword } = changePasswordSchema.parse(req.body);

    // Check if user exists
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) {
        throw new BadRequestError('User not found');
    }

    // Hash the new password
    const passwordHash = await bcrypt.hash(newPassword, 12);

    // Update password
    await prisma.user.update({
        where: { id: req.params.id },
        data: { passwordHash },
    });

    // Invalidate all existing sessions for this user (force re-login)
    await prisma.session.deleteMany({
        where: { userId: req.params.id },
    });

    res.json({
        success: true,
        message: `Password for ${user.name} (${user.email}) has been reset successfully. All existing sessions have been revoked.`,
    });
});

export default router;
