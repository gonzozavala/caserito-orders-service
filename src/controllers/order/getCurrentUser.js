import db from '../../data/db.js';
import User from '../../models/User.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.userId;

    let user = null;
    for (const u of db.users.values()) {
      if (u.id === userId) {
        user = u instanceof User ? u : new User(u);
        break;
      }
    }

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        phone: user.phone,
        name: user.name
      }
    });
  } catch (error) {
    logger.error('-> Get Current User Error:', error);
    return httpErrorHandler.sendError(res, "Failed to fetch user information.", error);
  }
};

export default getCurrentUser;
