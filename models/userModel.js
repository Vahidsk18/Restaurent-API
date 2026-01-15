const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    address: {
        type: Array,
        required: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    usertype: {
        type: String,
        required: true,
        default: 'client',
        enum: ['client', 'admin', 'vendor', 'driver'],
    },
    profileimg: {
        type: String,
        default: 'data:image/png;base64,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'
    },
    securityanswer:{
        type: String,
         required: [true,"answer is required"]
    }
}, { timestamps: true })


const userModel = mongoose.model('user', userSchema)
module.exports = userModel