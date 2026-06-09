import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    price: Number,
    stock: Number
}, { timestamps: true });

export default mongoose.models.Menu || mongoose.model('Menu', menuSchema);
