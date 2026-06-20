import { Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../../database/models';
import { environment } from '../../config/environment';
import { AuthRequest } from '../../middleware/auth.middleware';

const SALT_ROUNDS = 12;

interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  role: 'admin' | 'teacher';
}

interface LoginDto {
  email: string;
  password: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface AuthUser {
  _id: string;
  fullName: string;
  email: string;
  role: string;
}

function generateTokens(user: IUser): AuthTokens {
  const payload = { userId: user._id, role: user.role };
  const accessToken = jwt.sign(payload, environment.jwtSecret, { expiresIn: '15m' });
  const refreshToken = jwt.sign(payload, environment.jwtRefreshSecret, { expiresIn: '7d' });
  return { accessToken, refreshToken };
}

function sanitizeUser(user: IUser): AuthUser {
  return {
    _id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    role: user.role
  };
}

export async function register(req: AuthRequest, res: Response): Promise<void> {
  const { fullName, email, password, role }: RegisterDto = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    res.status(409).json({ success: false, message: 'Email already registered' });
    return;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ fullName, email, passwordHash, role });

  const tokens = generateTokens(user);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: environment.nodeEnv === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { user: sanitizeUser(user), accessToken: tokens.accessToken }
  });
}

export async function login(req: AuthRequest, res: Response): Promise<void> {
  const { email, password }: LoginDto = req.body;

  const user = await User.findOne({ email });
  if (!user || user.status !== 'active') {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
    return;
  }

  const isValid = await user.comparePassword(password);
  if (!isValid) {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
    return;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const tokens = generateTokens(user);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: environment.nodeEnv === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.json({
    success: true,
    message: 'Login successful',
    data: { user: sanitizeUser(user), accessToken: tokens.accessToken }
  });
}

export async function logout(req: AuthRequest, res: Response): Promise<void> {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: environment.nodeEnv === 'production',
    sameSite: 'strict'
  });
  res.json({ success: true, message: 'Logged out successfully' });
}

export async function refreshToken(req: AuthRequest, res: Response): Promise<void> {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    res.status(401).json({ success: false, message: 'No refresh token' });
    return;
  }

  try {
    const decoded = jwt.verify(refreshToken, environment.jwtRefreshSecret) as { userId: string; role: string };
    const user = await User.findById(decoded.userId);

    if (!user || user.status !== 'active') {
      res.status(401).json({ success: false, message: 'Invalid refresh token' });
      return;
    }

    const tokens = generateTokens(user);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: environment.nodeEnv === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      success: true,
      message: 'Token refreshed',
      data: { user: sanitizeUser(user), accessToken: tokens.accessToken }
    });
  } catch {
    res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
}

export async function me(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user?.userId;
  if (!userId) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }

  const user = await User.findById(userId).select('-passwordHash');
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  res.json({ success: true, data: { user: sanitizeUser(user) } });
}