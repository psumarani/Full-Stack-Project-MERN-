import Order from '../models/Order.js';

export const placeOrder = async (req, res, next) => {
    try {
        const isOrderPlaced = await Order.findOne({ orderName: req.body.orderName });
        if (isOrderPlaced) return res.status(409).json({ success: false, message: 'Order already placed with same name' });
        const newOrder = new Order(req.body);
        const saved = await newOrder.save();
        return res.status(201).json({ success: true, data: saved });
    } catch (err) {
        return next(err);
    }
};

export const getOrders = async (req, res, next) => {
    try {
        const allOrders = await Order.find();
        return res.json({ success: true, data: allOrders });
    } catch (err) {
        return next(err);
    }
};

export const updateOrder = async (req, res, next) => {
    try {
        const updated = await Order.findOneAndUpdate({ orderName: req.body.orderName }, req.body, { returnDocument: 'after' });
        if (updated) return res.json({ success: true, data: updated });
        return res.status(404).json({ success: false, message: 'Order not found' });
    } catch (err) {
        return next(err);
    }
};

export const deleteOrder = async (req, res, next) => {
    try {
        const deleted = await Order.findOneAndDelete({ orderName: req.query.orderName });
        if (deleted) return res.json({ success: true, message: 'Order deleted successfully' });
        return res.status(404).json({ success: false, message: 'Order not found' });
    } catch (err) {
        return next(err);
    }
};
