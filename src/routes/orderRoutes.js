import express from 'express';

import orderController from '../controllers/orderController.js';
import authMiddleware from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/', orderController.createOrder);

// Protected customer routes
router.get('/my-orders', authMiddleware, orderController.getMyOrders);

// Protected general routes
router.get('/:id', authMiddleware, orderController.getOrderById);
router.patch('/:id/status', authMiddleware, orderController.updateStatus);
router.patch('/:id/cancel', authMiddleware, orderController.cancelOrder);


router.get('/', authMiddleware, orderController.getOrders);

router.get('/me', authMiddleware, orderController.getCurrentUser);

export default router;
