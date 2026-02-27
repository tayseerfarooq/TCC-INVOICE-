import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';

export function auditLog(action: string) {
    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        // Capture the original json method
        const originalJson = res.json.bind(res);

        res.json = (data: any) => {
            // Log only successful mutations (2xx status codes)
            if (res.statusCode >= 200 && res.statusCode < 300) {
                const entityId = data?.id || data?.data?.id || req.params?.id || null;

                prisma.auditLog.create({
                    data: {
                        userId: req.user?.userId || null,
                        action,
                        entityType: action.split('.')[0],
                        entityId: entityId ? String(entityId) : null,
                        metadata: {
                            method: req.method,
                            path: req.originalUrl,
                            body: req.method !== 'GET' ? sanitizeBody(req.body) : undefined,
                        },
                        ipAddress: req.ip || req.socket.remoteAddress || null,
                    },
                }).catch((err) => {
                    console.error('Audit log error:', err);
                });
            }

            return originalJson(data);
        };

        next();
    };
}

// Remove sensitive fields before logging
function sanitizeBody(body: any): any {
    if (!body) return undefined;
    const sanitized = { ...body };
    const sensitiveKeys = ['password', 'passwordHash', 'token', 'refreshToken', 'secret'];
    for (const key of sensitiveKeys) {
        if (key in sanitized) {
            sanitized[key] = '[REDACTED]';
        }
    }
    return sanitized;
}
