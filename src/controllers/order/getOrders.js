import db from '../../data/db.js';
import Order from '../../models/Order.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const getOrders = async (req, res) => {
  try {
    const { status } = req.query;

    let ordersList = Array.from(db.orders.values())
      .map(orderData => orderData instanceof Order ? orderData : new Order(orderData))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (status) {
      ordersList = ordersList.filter(order => order.status === status.toUpperCase());
    }

    res.json({
      success: true,
      total: ordersList.length,
      data: ordersList.map(o => o.toJSON())
    });
  } catch (error) {
    logger.error('-> Get Orders Error:', error);
    return httpErrorHandler.sendError(res, "Failed to fetch orders. Please try again.", error);
  }
};

export default getOrders;
