import db from '../../data/db.js';
import Order from '../../models/Order.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const orderData = db.orders.get(id);
    if (!orderData) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const order = orderData instanceof Order ? orderData : new Order(orderData);

    // Ownership check
    if (order.customerId !== userId) {
      return res.status(403).json({
        success: false,
        message: "You don't have permission to view this order"
      });
    }

    res.json({
      success: true,
      data: order.toJSON()
    });
  } catch (error) {
    logger.error('-> Get Order By ID Error:', error);
    return httpErrorHandler.sendError(res, "Failed to fetch order. Please try again.", error);
  }
};

export default getOrderById;
