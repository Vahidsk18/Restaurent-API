const express = require('express')
const router = express.Router()

const { addRestaurent, getAllRestaurent, getIdRestaurent, deleteRestaurent } = require('../controllers/restaurentController')

// create res
router.post('/create', addRestaurent)

// get all res
router.get('/getall', getAllRestaurent)

// get single res by id
router.get('/get/:id', getIdRestaurent)

//delete res
router.delete('/delete/:id', deleteRestaurent)

module.exports = router