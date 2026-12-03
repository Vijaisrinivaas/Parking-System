import type { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';
import { verifyAccessToken } from '../services/token.service';

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER' };
    }
  }
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    next(new ApiError(401, 'UNAUTHORIZED', 'Authentication required'));
    return;
  }
  try {
    const payload = verifyAccessToken(header.slice(7));
    req.user = payload as { id: string; role: 'SUPER_ADMIN' | 'ADMIN' | 'DRIVER' };
    next();
  } catch {
    next(new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired token'));
  }
}
