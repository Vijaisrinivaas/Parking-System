import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';

export function signAccessToken(payload: object): string {
  return (jwt.sign as any)(payload, env.accessSecret, { expiresIn: env.accessExpires });
}

export function signRefreshToken(payload: object): string {
  return (jwt.sign as any)(payload, env.refreshSecret, { expiresIn: env.refreshExpires });
}

export function verifyAccessToken(token: string): { id: string; role: string } {
  return jwt.verify(token, env.accessSecret) as { id: string; role: string };
}

export function verifyRefreshToken(token: string): { id: string; role: string } {
  return jwt.verify(token, env.refreshSecret) as { id: string; role: string };
}
