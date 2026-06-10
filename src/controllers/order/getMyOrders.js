import db from '../../data/db.js';
import Order from '../../models/Order.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    let ordersList = Array.from(db.orders.values())
      .map(orderData => orderData instanceof Order ? orderData : new Order(orderData))
      .filter(order => order.customerId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      total: ordersList.length,
      data: ordersList.map(order=> order.toJSON())
    });
  } catch (error) {
    logger.error('-> Get My Orders Error:', error);
    return httpErrorHandler.sendError(res, "Failed to fetch your orders. Please try again.", error);
  }
};

export default getMyOrders;
