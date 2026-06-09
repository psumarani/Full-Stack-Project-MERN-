import Product from '../models/Product.js';

export const addToCart = async (req, res, next) => {
    try {
        const existing = await Product.findOne({ title: req.body.title });
        if (existing) return res.status(409).json({ success: false, message: 'Already added to cart' });
        const newCartItem = new Product(req.body);
        const saved = await newCartItem.save();
        return res.status(201).json({ success: true, data: saved });
    } catch (err) {
        return next(err);
    }
};

export const getCartItems = async (req, res, next) => {
    try {
        const items = await Product.find();
        return res.json({ success: true, data: items });
    } catch (err) {
        return next(err);
    }
};

export const deleteCartItem = async (req, res, next) => {
    try {
        const deleted = await Product.findOneAndDelete({ title: req.query.title });
        if (deleted) return res.json({ success: true, message: 'Product deleted from cart' });
        return res.status(404).json({ success: false, message: 'Cart item not found' });
    } catch (err) {
        return next(err);
    }
};
