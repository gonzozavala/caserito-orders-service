import jwtUtils from '../utils/jwt.js';

const removeBearerPrefix = (authHeader) => authHeader.split(' ')[1];

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided."
    });
  }
  const token = removeBearerPrefix(authHeader);

  const decoded = jwtUtils.verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }

  req.user = decoded;
  next();
};

export default authMiddleware;
