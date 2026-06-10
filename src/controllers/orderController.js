import cancelOrder from './order/cancelOrder.js';
import createOrder from './order/createOrder.js';
import getCurrentUser from './order/getCurrentUser.js';
import getMyOrders from './order/getMyOrders.js';
import getOrderById from './order/getOrderById.js';
import getOrders from './order/getOrders.js';
import updateStatus from './order/updateStatus.js';


const orderController = {
  cancelOrder,
  createOrder,
  getCurrentUser,
  getMyOrders,
  getOrderById,
  getOrders,
  updateStatus
};

export default orderController;
