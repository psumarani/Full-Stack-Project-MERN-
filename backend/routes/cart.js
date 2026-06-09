import express from 'express';
import { addToCart, getCartItems, deleteCartItem } from '../controllers/cartController.js';
import validate from '../middlewares/validateRequest.js';
import { addToCartSchema, deleteCartQuerySchema } from '../validators/cartValidator.js';

const router = express.Router();

router.post('/addToCart', validate(addToCartSchema, 'body'), addToCart);
router.get('/cart-items', getCartItems);
router.delete('/delete-cartItem', validate(deleteCartQuerySchema, 'query'), deleteCartItem);

export default router;
