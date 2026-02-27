import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return;
    }

    // Prisma known errors
    if (err.constructor.name === 'PrismaClientKnownRequestError') {
        const prismaErr = err as any;
        if (prismaErr.code === 'P2002') {
            res.status(409).json({
                success: false,
                message: `Duplicate value for: ${prismaErr.meta?.target?.join(', ')}`,
            });
            return;
        }
        if (prismaErr.code === 'P2025') {
            res.status(404).json({
                success: false,
                message: 'Record not found',
            });
            return;
        }
    }

    // Zod validation errors
    if (err.constructor.name === 'ZodError') {
        res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: (err as any).issues,
        });
        return;
    }

    console.error('Unhandled error:', err);

    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    });
}
