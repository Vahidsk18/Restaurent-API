const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    imgurl: {
        type: String,
        default: 'https://c7.alamy.com/comp/PCYG1J/pizzeria-fast-food-logo-or-label-happy-chef-holding-pizza-and-scapula-in-hands-vector-illustration-PCYG1J.jpg'
    }
}, { timestamps: true })


const categoryModel = mongoose.model('category', categorySchema)
module.exports = categoryModel