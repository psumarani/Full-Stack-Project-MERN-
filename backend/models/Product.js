import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({ rate: Number, count: Number }, { _id: false });

const productSchema = new mongoose.Schema({
    category: String,
    price: Number,
    rating: ratingSchema,
    description: String,
    image: String,
    title: { type: String, required: true },
    id: Number
}, { timestamps: true });

export const ProductSchema = productSchema;
export default mongoose.models.ProductCart || mongoose.model('ProductCart', productSchema);
