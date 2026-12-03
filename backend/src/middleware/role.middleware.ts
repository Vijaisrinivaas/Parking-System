import type { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';

export function requireRole(...roles: Array<'SUPER_ADMIN' | 'ADMIN' | 'DRIVER'>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      next(new ApiError(403, 'FORBIDDEN', 'You do not have permission for this action'));
      return;
    }
    next();
  };
}
