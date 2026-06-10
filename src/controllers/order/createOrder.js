import db from '../../data/db.js';
import Order from '../../models/Order.js';
import User from '../../models/User.js';
import menuService from '../../services/menuService.js';
import httpErrorHandler from '../../utils/httpErrorHandler.js';
import jwtUtils from '../../utils/jwt.js';
import logger from '../../utils/logger.js';
import validator from '../../utils/validator.js';

const createOrder = async (req, res) => {
  try {
    const {
      customerPhone,
      customerName,
      orderType = "TAKEAWAY",
      items,
      deliveryAddress,
      customerNotes = ""
    } = req.body;

    // Validation
    const validation = validator.validateCreateOrder(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    // Menu Service validation
    const menuValidation = await menuService.validateOrderItems(items);
    if (!menuValidation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid menu items",
        error: menuValidation.error || "Some items are not available"
      });
    }

    const validatedItems = menuValidation.validatedItems;

    // User handling
    let user = db.users.get(customerPhone);
    if (!user) {
      user = new User({ phone: customerPhone, name: customerName });
      db.users.set(customerPhone, user);
    } else if (customerName) {
      user.name = customerName;
    }

    // Calculate totals
    const subTotal = validatedItems.reduce((sum, item) => sum + item.subTotal, 0);
    const DELIVERY_FEE = 1500;
    const deliveryFee = orderType === "DELIVERY" ? DELIVERY_FEE : 0;

    const order = new Order({
      customerId: user.id,
      customerPhone,
      customerName: user.name,
      orderType,
      items: validatedItems,
      subTotal,
      deliveryFee,
      totalAmount: subTotal + deliveryFee,
      deliveryAddress: orderType === "DELIVERY" ? deliveryAddress : null,
      customerNotes
    });

    order.statusHistory = [{
      status: "PENDING",
      timestamp: order.createdAt,
      changedBy: "customer",
      notes: "Order created successfully"
    }];

    db.orders.set(order.id, order);
    db.save();

    logger.info(`-> Order Created: #${order.orderNumber} - Total: ${order.totalAmount}`);

    const token = jwtUtils.generateToken(user);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      token: token,
      data: {
        order: order.toJSON(),
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name
        }
      }
    });

  } catch (error) {
    logger.error('-> Create Order Error:', error);
    return httpErrorHandler.sendError(res, "Failed to create order. Please try again.", error);
  }
}

export default createOrder;
