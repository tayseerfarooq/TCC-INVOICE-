import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';

// Route imports
import authRoutes from './modules/auth/auth.routes';
import clientsRoutes from './modules/clients/clients.routes';
import servicesRoutes from './modules/services/services.routes';
import documentsRoutes from './modules/documents/documents.routes';
import billingRoutes from './modules/billing/billing.routes';
import auditRoutes from './modules/audit/audit.routes';
import contactRoutes from './modules/contact/contact.routes';
import blogRoutes from './modules/blog/blog.routes';
import path from 'path';

const app = express();

// ─── Trust proxy (nginx sits in front — needed for correct rate-limit IP detection) ───
app.set('trust proxy', 1);

// ─── Security ───
app.use(helmet());
app.use(cors({
    origin: env.FRONTEND_URL.split(',').map(u => u.trim()),
    credentials: true,
}));

// ─── Rate Limiting ───
const generalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 100,
    message: { success: false, message: 'Too many requests, please try again later' },
});

const authLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 10, // 10 auth attempts per minute
    message: { success: false, message: 'Too many login attempts, please try again later' },
});

app.use(generalLimiter);

// ─── Body Parsing ───
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Cookie Parser (needed for HttpOnly auth cookies) ───
app.use(cookieParser());

// ─── Health Check ───
app.get('/api/health', (_req, res) => {
    res.json({
        success: true,
        message: 'The Checklist Co. API is running',
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
    });
});

// ─── API Routes ───
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/clients', clientsRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/documents', documentsRoutes);
app.use('/api/invoices', billingRoutes);
app.use('/api/audit-logs', auditRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/blog', blogRoutes);

// ─── Static file serving for blog uploads ───
app.use('/api/uploads/blog', express.static(path.join(env.UPLOAD_DIR, 'blog')));

// ─── 404 Handler ───
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── Global Error Handler ───
app.use(errorHandler);

// ─── Start Server ───
app.listen(env.PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════╗
║   The Checklist Co. API Server                ║
║   Running on port ${env.PORT}                        ║
║   Environment: ${env.NODE_ENV.padEnd(11)}               ║
║   Ready to accept connections                 ║
╚═══════════════════════════════════════════════╝
  `);
});

export default app;
