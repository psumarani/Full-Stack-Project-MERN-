import mongoose from 'mongoose';
import ProductModel, { ProductSchema } from './Product.js';

// Reuse the Product schema for master products
export default mongoose.models.MasterProduct || mongoose.model('MasterProduct', ProductSchema);
