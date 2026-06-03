import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../utils/jwt';
import { UnauthorizedError } from '../utils/errors';

// Extend Express Request to include user
declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
    // ── Try HttpOnly cookie first (preferred, XSS-safe) ──
    let token: string | undefined = req.cookies?.access_token;

    // ── Fall back to Authorization header (legacy / API clients) ──
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }
    }

    if (!token) {
        throw new UnauthorizedError('Authentication required');
    }

    try {
        const payload = verifyAccessToken(token);
        req.user = payload;
        next();
    } catch {
        throw new UnauthorizedError('Invalid or expired token');
    }
}
