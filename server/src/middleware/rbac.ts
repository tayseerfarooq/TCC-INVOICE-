import { Request, Response, NextFunction } from 'express';
import { ForbiddenError } from '../utils/errors';
import { Role } from '@prisma/client';

export function requireRole(...roles: Role[]) {
    return (req: Request, _res: Response, next: NextFunction): void => {
        if (!req.user) {
            throw new ForbiddenError('No user context');
        }

        if (!roles.includes(req.user.role as Role)) {
            throw new ForbiddenError('Insufficient permissions');
        }

        next();
    };
}
