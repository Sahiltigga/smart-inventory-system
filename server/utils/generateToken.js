import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';

/**
 * Generate signed JWT token containing user identification and role
 * @param {string} id - User ObjectId
 * @param {string} role - User role (ADMIN | STAFF)
 * @returns {string} Signed JWT Token
 */
export const generateToken = (id, role = 'STAFF') => {
  return jwt.sign({ id, role }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN || '7d'
  });
};

export default generateToken;
