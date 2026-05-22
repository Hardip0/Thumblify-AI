const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes — require valid JWT
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'thumblify_secret');
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

// Admin only
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ success: false, message: 'Admin access required' });
};

// Check if user has credits
const requireCredits = async (req, res, next) => {
  if (req.user.credits <= 0) {
    return res.status(402).json({
      success: false,
      message: 'No credits remaining. Please upgrade your plan.',
      upgradeRequired: true
    });
  }
  next();
};

module.exports = { protect, adminOnly, requireCredits };
