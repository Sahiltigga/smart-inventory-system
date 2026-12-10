import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import User from '../models/User.js';

/**
 * Protect routes - Verify JWT Bearer token and attach active user to req.user
 */
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this resource. No authentication token provided.'
    });
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    
    // Fetch user from DB excluding password
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token is invalid or expired. Please login again.',
      error: error.message
    });
  }
};

/**
 * Role-based authorization middleware
 * @param  {...string} roles - Allowed roles (e.g. 'ADMIN', 'STAFF')
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: User role '${req.user?.role || 'GUEST'}' is not authorized to perform this operation.`
      });
    }
    next();
  };
};

/**
 * Admin-only shortcut middleware
 */
export const adminOnly = authorize('ADMIN');

export default {
  protect,
  authorize,
  adminOnly
};
