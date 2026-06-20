import type { Request, Response, NextFunction } from 'express';

export function validationMiddleware(req: Request, res: Response, next: NextFunction) {
  next();
}