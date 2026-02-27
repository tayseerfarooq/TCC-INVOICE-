import { Router, Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../config/database';
import { authMiddleware } from '../../middleware/auth';
import { requireRole } from '../../middleware/rbac';
import { auditLog } from '../../middleware/audit';
import { NotFoundError, ForbiddenError } from '../../utils/errors';

const router = Router();

// All client routes require authentication
router.use(authMiddleware);

// ─── Validation Schemas ───
const createClientSchema = z.object({
    referenceId: z.string().min(1),
    name: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
});

const updateClientSchema = z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    isActive: z.boolean().optional(),
});

// ─── GET /api/clients ─── (Admin: all, Client: own only)
router.get('/', async (req: Request, res: Response) => {
    if (req.user!.role === 'ADMIN') {
        const clients = await prisma.client.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                _count: { select: { services: true, documents: true, invoices: true } },
            },
        });
        res.json({ success: true, data: clients });
    } else {
        // Client users can only see their own client
        if (!req.user!.clientId) {
            throw new ForbiddenError('No client associated with your account');
        }
        const client = await prisma.client.findUnique({
            where: { id: req.user!.clientId },
            include: {
                _count: { select: { services: true, documents: true, invoices: true } },
            },
        });
        res.json({ success: true, data: client ? [client] : [] });
    }
});

// ─── GET /api/clients/:id ───
router.get('/:id', async (req: Request, res: Response) => {
    const client = await prisma.client.findUnique({
        where: { id: req.params.id },
        include: {
            services: { orderBy: { createdAt: 'desc' } },
            _count: { select: { documents: true, invoices: true } },
        },
    });

    if (!client) throw new NotFoundError('Client not found');

    // Clients can only view their own
    if (req.user!.role === 'CLIENT' && req.user!.clientId !== client.id) {
        throw new ForbiddenError('Access denied');
    }

    res.json({ success: true, data: client });
});

// ─── POST /api/clients ─── (Admin only)
router.post('/', requireRole('ADMIN'), auditLog('client.create'), async (req: Request, res: Response) => {
    const data = createClientSchema.parse(req.body);

    const client = await prisma.client.create({ data });

    res.status(201).json({ success: true, data: client });
});

// ─── PATCH /api/clients/:id ─── (Admin only)
router.patch('/:id', requireRole('ADMIN'), auditLog('client.update'), async (req: Request, res: Response) => {
    const data = updateClientSchema.parse(req.body);

    const client = await prisma.client.update({
        where: { id: req.params.id },
        data,
    });

    res.json({ success: true, data: client });
});

// ─── DELETE /api/clients/:id ─── (Admin only — soft delete)
router.delete('/:id', requireRole('ADMIN'), auditLog('client.deactivate'), async (req: Request, res: Response) => {
    const client = await prisma.client.update({
        where: { id: req.params.id },
        data: { isActive: false },
    });

    res.json({ success: true, data: client, message: 'Client deactivated' });
});

export default router;
