import { Router, Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../config/database';
import { authMiddleware } from '../../middleware/auth';
import { requireRole } from '../../middleware/rbac';
import { auditLog } from '../../middleware/audit';
import { NotFoundError, ForbiddenError } from '../../utils/errors';

const router = Router();

router.use(authMiddleware);

// ─── Validation ───
const createServiceSchema = z.object({
    clientId: z.string().uuid(),
    title: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD']).default('OPEN'),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
});

const updateServiceSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD']).optional(),
    startDate: z.string().datetime().optional().nullable(),
    endDate: z.string().datetime().optional().nullable(),
});

const createTaskSchema = z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    sortOrder: z.number().int().default(0),
    dueDate: z.string().datetime().optional(),
});

const updateTaskSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    sortOrder: z.number().int().optional(),
    isCompleted: z.boolean().optional(),
    isCurrent: z.boolean().optional(),
    dueDate: z.string().datetime().optional().nullable(),
});

// Helper: scope query by user role
function clientScope(req: Request): { clientId: string } | {} {
    if (req.user!.role === 'CLIENT' && req.user!.clientId) {
        return { clientId: req.user!.clientId };
    }
    return {};
}

// ═══════════════════════════════════════════
//  SERVICES
// ═══════════════════════════════════════════

// ─── GET /api/services ───
router.get('/', async (req: Request, res: Response) => {
    const services = await prisma.service.findMany({
        where: clientScope(req),
        orderBy: { createdAt: 'desc' },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
            tasks: { orderBy: { sortOrder: 'asc' } },
            _count: { select: { documents: true } },
        },
    });

    // Compute progress for each service
    const data = services.map((s) => {
        const total = s.tasks.length;
        const done = s.tasks.filter((t) => t.isCompleted).length;
        const progress = total > 0 ? Math.round((done / total) * 100) : 0;
        return { ...s, progress };
    });

    res.json({ success: true, data });
});

// ─── GET /api/services/:id ───
router.get('/:id', async (req: Request, res: Response) => {
    const service = await prisma.service.findUnique({
        where: { id: req.params.id },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
            tasks: { orderBy: { sortOrder: 'asc' } },
            documents: { orderBy: { uploadedAt: 'desc' } },
        },
    });

    if (!service) throw new NotFoundError('Service not found');

    // Client scope check
    if (req.user!.role === 'CLIENT' && req.user!.clientId !== service.clientId) {
        throw new ForbiddenError('Access denied');
    }

    const total = service.tasks.length;
    const done = service.tasks.filter((t) => t.isCompleted).length;
    const progress = total > 0 ? Math.round((done / total) * 100) : 0;

    res.json({ success: true, data: { ...service, progress } });
});

// ─── POST /api/services ─── (Admin only)
router.post('/', requireRole('ADMIN'), auditLog('service.create'), async (req: Request, res: Response) => {
    const data = createServiceSchema.parse(req.body);

    const service = await prisma.service.create({
        data: {
            clientId: data.clientId,
            title: data.title,
            description: data.description,
            status: data.status,
            startDate: data.startDate ? new Date(data.startDate) : null,
            endDate: data.endDate ? new Date(data.endDate) : null,
        },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
        },
    });

    res.status(201).json({ success: true, data: service });
});

// ─── PATCH /api/services/:id ─── (Admin only)
router.patch('/:id', requireRole('ADMIN'), auditLog('service.update'), async (req: Request, res: Response) => {
    const data = updateServiceSchema.parse(req.body);

    const updateData: any = { ...data };
    if (data.startDate !== undefined) updateData.startDate = data.startDate ? new Date(data.startDate) : null;
    if (data.endDate !== undefined) updateData.endDate = data.endDate ? new Date(data.endDate) : null;

    const service = await prisma.service.update({
        where: { id: req.params.id },
        data: updateData,
    });

    res.json({ success: true, data: service });
});

// ─── DELETE /api/services/:id ─── (Admin only)
router.delete('/:id', requireRole('ADMIN'), auditLog('service.delete'), async (req: Request, res: Response) => {
    await prisma.service.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Service deleted' });
});

// ═══════════════════════════════════════════
//  TIMELINE TASKS (nested under services)
// ═══════════════════════════════════════════

// ─── GET /api/services/:id/timeline ───
router.get('/:id/timeline', async (req: Request, res: Response) => {
    const service = await prisma.service.findUnique({
        where: { id: req.params.id },
        include: { tasks: { orderBy: { sortOrder: 'asc' } } },
    });

    if (!service) throw new NotFoundError('Service not found');

    if (req.user!.role === 'CLIENT' && req.user!.clientId !== service.clientId) {
        throw new ForbiddenError('Access denied');
    }

    const total = service.tasks.length;
    const done = service.tasks.filter((t) => t.isCompleted).length;
    const progress = total > 0 ? Math.round((done / total) * 100) : 0;

    res.json({
        success: true,
        data: {
            service: {
                id: service.id,
                title: service.title,
                status: service.status,
                progress,
            },
            milestones: service.tasks,
        },
    });
});

// ─── POST /api/services/:id/timeline ─── (Admin only)
router.post('/:id/timeline', requireRole('ADMIN'), auditLog('task.create'), async (req: Request, res: Response) => {
    const serviceId = req.params.id;
    const data = createTaskSchema.parse(req.body);

    // Verify service exists
    const service = await prisma.service.findUnique({ where: { id: serviceId } });
    if (!service) throw new NotFoundError('Service not found');

    const task = await prisma.timelineTask.create({
        data: {
            serviceId,
            title: data.title,
            description: data.description,
            sortOrder: data.sortOrder,
            dueDate: data.dueDate ? new Date(data.dueDate) : null,
        },
    });

    res.status(201).json({ success: true, data: task });
});

// ─── PATCH /api/services/:serviceId/timeline/:taskId ─── (Admin only)
router.patch('/:serviceId/timeline/:taskId', requireRole('ADMIN'), auditLog('task.update'), async (req: Request, res: Response) => {
    const data = updateTaskSchema.parse(req.body);

    const updateData: any = { ...data };
    if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;

    // If marking as completed, set completedAt
    if (data.isCompleted === true) {
        updateData.completedAt = new Date();
    } else if (data.isCompleted === false) {
        updateData.completedAt = null;
    }

    const task = await prisma.timelineTask.update({
        where: { id: req.params.taskId },
        data: updateData,
    });

    res.json({ success: true, data: task });
});

// ─── DELETE /api/services/:serviceId/timeline/:taskId ─── (Admin only)
router.delete('/:serviceId/timeline/:taskId', requireRole('ADMIN'), auditLog('task.delete'), async (req: Request, res: Response) => {
    await prisma.timelineTask.delete({ where: { id: req.params.taskId } });
    res.json({ success: true, message: 'Task deleted' });
});

export default router;
