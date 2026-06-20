import type { Request, Response, NextFunction } from 'express';

export function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {
  res.status(500).json({ success: false, message: err.message });
}