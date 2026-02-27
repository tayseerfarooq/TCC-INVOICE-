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
const createInvoiceSchema = z.object({
    clientId: z.string().uuid(),
    invoiceNumber: z.string().min(1),
    invoiceDate: z.string(), // ISO date string
    dueDate: z.string().optional(),
    amount: z.number().positive(),
    status: z.enum(['UNPAID', 'PAID', 'OVERDUE', 'CANCELLED']).default('UNPAID'),
    pdfKey: z.string().optional(),
});

const updateInvoiceSchema = z.object({
    invoiceDate: z.string().optional(),
    dueDate: z.string().optional().nullable(),
    amount: z.number().positive().optional(),
    status: z.enum(['UNPAID', 'PAID', 'OVERDUE', 'CANCELLED']).optional(),
    pdfKey: z.string().optional(),
});

// ─── GET /api/invoices ───
router.get('/', async (req: Request, res: Response) => {
    const where: any = {};

    if (req.user!.role === 'CLIENT') {
        if (!req.user!.clientId) throw new ForbiddenError('No client associated');
        where.clientId = req.user!.clientId;
    } else if (req.query.clientId) {
        where.clientId = req.query.clientId;
    }

    const invoices = await prisma.invoice.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
        },
    });

    res.json({ success: true, data: invoices });
});

// ─── GET /api/invoices/:id ───
router.get('/:id', async (req: Request, res: Response) => {
    const invoice = await prisma.invoice.findUnique({
        where: { id: req.params.id },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
        },
    });

    if (!invoice) throw new NotFoundError('Invoice not found');

    if (req.user!.role === 'CLIENT' && req.user!.clientId !== invoice.clientId) {
        throw new ForbiddenError('Access denied');
    }

    res.json({ success: true, data: invoice });
});

// ─── POST /api/invoices ─── (Admin only)
router.post('/', requireRole('ADMIN'), auditLog('invoice.create'), async (req: Request, res: Response) => {
    const data = createInvoiceSchema.parse(req.body);

    const invoice = await prisma.invoice.create({
        data: {
            clientId: data.clientId,
            invoiceNumber: data.invoiceNumber,
            invoiceDate: new Date(data.invoiceDate),
            dueDate: data.dueDate ? new Date(data.dueDate) : null,
            amount: data.amount,
            status: data.status,
            pdfKey: data.pdfKey || null,
        },
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
        },
    });

    res.status(201).json({ success: true, data: invoice });
});

// ─── PATCH /api/invoices/:id ─── (Admin only)
router.patch('/:id', requireRole('ADMIN'), auditLog('invoice.update'), async (req: Request, res: Response) => {
    const data = updateInvoiceSchema.parse(req.body);

    const updateData: any = { ...data };
    if (data.invoiceDate) updateData.invoiceDate = new Date(data.invoiceDate);
    if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;

    const invoice = await prisma.invoice.update({
        where: { id: req.params.id },
        data: updateData,
        include: {
            client: { select: { id: true, referenceId: true, name: true } },
        },
    });

    res.json({ success: true, data: invoice });
});

// ─── DELETE /api/invoices/:id ─── (Admin only)
router.delete('/:id', requireRole('ADMIN'), auditLog('invoice.delete'), async (req: Request, res: Response) => {
    await prisma.invoice.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Invoice deleted' });
});

export default router;
