import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
    foods: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Food'
        }
    ],
    payment : {},
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    status: {
        type: String,
        enum: ['Preparing','Prepared','delivered','on the way'],
        default: 'Preparing'
    }
},{timestamps: true});

const OrderModel = mongoose.models.Order || mongoose.model("Order",orderSchema);

export default OrderModel;