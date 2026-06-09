import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderName: { type: String, required: true },
    qty: { type: Number, default: 1 },
    price: { type: Number, default: 0 },
    location: String,
    contactNo: String
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
