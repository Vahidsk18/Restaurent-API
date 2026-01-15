const express = require('express')
const router = express.Router()


const { userSignup, userSign } = require('../controllers/authController')
const { resetPassword } = require('../controllers/userControllers')

//user register
router.post('/register', userSignup)

//user login
router.post('/login', userSign)

//user reset password
router.put('/resetpassword', resetPassword); // public


module.exports = router