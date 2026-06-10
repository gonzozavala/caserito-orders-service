import jwt from 'jsonwebtoken';

import JWT_CONFIG from '../config/auth.js';

const { JWT_SECRET, JWT_EXPIRES_IN } = JWT_CONFIG;

const jwtUtils = {
  generateToken(user) {
    const payload = {
      userId: user.id,
      phone: user.phone,
      name: user.name
    };

    return jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN
    });
  },

  verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return null;
    }
  }
};

export default jwtUtils;
