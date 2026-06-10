import db from '../../data/db.js';
import Order from '../../models/Order.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import logger from '../../utils/logger.js';

const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const orderData = db.orders.get(id);
    if (!orderData) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const order = orderData instanceof Order ? orderData : new Order(orderData);

    if (order.status === "COMPLETED") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel a completed order"
      });
    }

    order.status = "CANCELLED";
    order.cancelReason = reason || "Cancelled by request";
    order.cancelledAt = new Date().toISOString();
    order.updatedAt = new Date().toISOString();

    order.statusHistory.push({
      status: "CANCELLED",
      timestamp: order.cancelledAt,
      changedBy: "customer",
      notes: order.cancelReason
    });

    db.orders.set(id, order);
    db.save();

    res.json({
      success: true,
      message: "Order cancelled successfully",
      data: order.toJSON()
    });
  } catch (error) {
    logger.error('-> Cancel Order Error:', error);
    return httpErrorHandler.sendError(res, "Failed to cancel order. Please try again.", error);
  }
};

export default cancelOrder;
