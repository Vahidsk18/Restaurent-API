const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    foods: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'food',
        },
    ],
    payment: {},
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    },
    status: {
        type: String,
        enum: ['preparing', 'processing', 'on the way', 'delivery'],
        default: 'preparing',
    },
}, { timestamps: true })


const orderModel = mongoose.model('order', orderSchema)
module.exports = orderModel