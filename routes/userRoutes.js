const express = require('express')
const router = express.Router()

const { getUser, updateUserDetails, updatePassword, deleteUser } = require('../controllers/userControllers')

//get user
router.get('/', getUser)

//update user
router.put('/update', updateUserDetails)

//update password
router.put('/updatepassword', updatePassword)

//delete password
router.delete('/deleteuser', deleteUser)



module.exports = router