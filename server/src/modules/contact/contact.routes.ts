import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { sendEmail } from '../../utils/email';
import { auditLog } from '../../middleware/audit';

const router = Router();

const contactSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
    subject: z.string().min(1),
    message: z.string().min(1),
});

// ─── POST /api/contact ─── (Public)
router.post('/', auditLog('contact.submit'), async (req: Request, res: Response) => {
    const { name, email, phone, subject, message } = contactSchema.parse(req.body);

    const fullMessage = `
New message from The Checklist Co. Contact Form

Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Subject: ${subject}

Message:
${message}
  `.trim();

    await sendEmail({
        to: 'css@thechecklistco.in',
        subject: `Contact Form: ${subject}`,
        text: fullMessage,
    });

    res.json({ success: true, message: 'Message sent successfully!' });
});

export default router;
