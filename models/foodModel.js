const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    imgurl: {
        type: String,
        default: 'https://c7.alamy.com/comp/PCYG1J/pizzeria-fast-food-logo-or-label-happy-chef-holding-pizza-and-scapula-in-hands-vector-illustration-PCYG1J.jpg'
    },
    foodtags: {
        type: String,
    },
    category: {
        type: String,
    },
    code: {
        type: String,
    },
    isavailable: {
        type: Boolean,
        default: true
    },
    restaurent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'restaurent'
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },
    ratingcount: {
        type: String,
    }

}, { timestamps: true })


const foodModel = mongoose.model('food', foodSchema)
module.exports = foodModel