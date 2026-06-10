import db from '../../data/db.js';
import Order from '../../models/Order.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "status is required" });
    }

    const orderData = db.orders.get(id);
    if (!orderData) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const order = orderData instanceof Order ? orderData : new Order(orderData);
    const oldStatus = order.status;

    order.status = status.toUpperCase();
    order.updatedAt = new Date().toISOString();

    if (status === "READY") order.readyAt = new Date().toISOString();
    if (status === "COMPLETED") order.completedAt = new Date().toISOString();

    order.statusHistory.push({
      status: order.status,
      timestamp: order.updatedAt,
      changedBy: "kitchen",
      notes: notes || `Changed from ${oldStatus} to ${order.status}`
    });

    db.orders.set(id, order);
    db.save();

    res.json({
      success: true,
      message: `Order status updated to ${order.status}`,
      data: order.toJSON()
    });
  } catch (error) {
    logger.error('-> Update Status Error:', error);
    return httpErrorHandler.sendError(res, "Failed to update order status. Please try again.", error);
  }
};

export default updateStatus;
