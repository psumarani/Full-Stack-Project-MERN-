import MasterProduct from '../models/MasterProduct.js';

export const getAllProducts = async (req, res, next) => {
    try {
        const allProducts = await MasterProduct.find();
        return res.json({ success: true, data: allProducts });
    } catch (err) {
        return next(err);
    }
};
