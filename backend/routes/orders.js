import express from 'express';
import { placeOrder, getOrders, updateOrder, deleteOrder } from '../controllers/orderController.js';
import validate from '../middlewares/validateRequest.js';
import { placeOrderSchema, updateOrderSchema, deleteOrderQuerySchema } from '../validators/orderValidator.js';

const router = express.Router();

router.post('/place-order', validate(placeOrderSchema, 'body'), placeOrder);
router.get('/my-orders', getOrders);
router.put('/update-orders', validate(updateOrderSchema, 'body'), updateOrder);
router.delete('/delete-order', validate(deleteOrderQuerySchema, 'query'), deleteOrder);

export default router;
