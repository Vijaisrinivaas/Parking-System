import type { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';

export function errorMiddleware(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof ApiError) {
    res.status(error.status).json({ message: error.message, code: error.code, status: error.status });
    return;
  }
  console.error(error);
  res.status(500).json({ message: 'Internal server error', code: 'INTERNAL_ERROR', status: 500 });
}
