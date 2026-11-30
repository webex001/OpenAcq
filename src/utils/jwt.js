import jwt from 'jsonwebtoken';
import logger from '#config/logger.js';
import { JWT_SECRET, EXPIRES_IN } from '#config/env.js';

const JWT_SECRET = JWT_SECRET || 'your-secret-key-please-change-in-production';
const JWT_EXPIRES_IN = EXPIRES_IN;

export const jwttoken = {
  sign: payload => {
    try {
      return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    } catch (e) {
      logger.error('Failed to authenticate token', e);
      throw new Error('Failed to authenticate token');
    }
  },
  verify: token => {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (e) {
      logger.error('Failed to authenticate token', e);
      throw new Error('Failed to authenticate token');
    }
  },
};
