const mongoose = require('mongoose')
const restaurentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    imgurl: {
        type: String,
    },
    foods: {
        type: Array,
    },
    time: {
        type: String,
    },
    pickup: {
        type: Boolean,
        default: true
    },
    delivery: {
        type: Boolean,
        default: true
    },
    isopen: {
        type: Boolean,
        default: true
    },
    logourl: {
        type: String,
    },
    rating: {
        type: Number,
        default: 1,
        min: 1,
        max: 5
    },
    ratingcount: {
        type: String,
    },
    restcode: {
        type: String,
    },
    coord: {
        address: { type: String }
    }


}, { timestamps: true })


const restaurentModel = mongoose.model('restaurent', restaurentSchema)
module.exports = restaurentModel