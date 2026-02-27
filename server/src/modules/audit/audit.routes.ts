import { Router, Request, Response } from 'express';
import prisma from '../../config/database';
import { authMiddleware } from '../../middleware/auth';
import { requireRole } from '../../middleware/rbac';

const router = Router();

// Audit logs are admin-only
router.use(authMiddleware);
router.use(requireRole('ADMIN'));

// ─── GET /api/audit-logs ─── (Admin only, with pagination)
router.get('/', async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const skip = (page - 1) * limit;

    // Optional filters
    const where: any = {};
    if (req.query.action) where.action = { contains: req.query.action as string };
    if (req.query.entityType) where.entityType = req.query.entityType;
    if (req.query.userId) where.userId = req.query.userId;

    const [logs, total] = await Promise.all([
        prisma.auditLog.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            skip,
            take: limit,
            include: {
                user: { select: { id: true, name: true, email: true, role: true } },
            },
        }),
        prisma.auditLog.count({ where }),
    ]);

    res.json({
        success: true,
        data: logs,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    });
});

export default router;
