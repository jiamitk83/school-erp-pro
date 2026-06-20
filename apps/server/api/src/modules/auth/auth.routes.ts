import { Router } from 'express';
import { register, login, logout, refreshToken, me } from './auth.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

export const authRoutes: Router = Router();

authRoutes.post('/register', register);
authRoutes.post('/login', login);
authRoutes.post('/logout', authMiddleware, logout);
authRoutes.post('/refresh-token', refreshToken);
authRoutes.get('/me', authMiddleware, me);