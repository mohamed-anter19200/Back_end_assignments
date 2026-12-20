import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';

export function generateAccessToken(
    payload: object,
    expiresIn: SignOptions['expiresIn']
): string {
    return jwt.sign(payload, env.jwt.key, { expiresIn });
}