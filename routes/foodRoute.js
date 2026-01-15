const express = require('express')
const router = express.Router()

const { createFood, getFood, getFoodById, getFoodByRestuarentId, updateFood, deleteFood, placeOrder, orderStatus } = require('../controllers/foodController');
const { checkAdmin } = require('../middlewares/adminMiddleware');

// create food
router.post('/create', createFood);

// getall food
router.get('/getall', getFood);

// get single food
router.get('/get/:id', getFoodById);

// get food on basis of restuarent id
router.get('/restuarent/:id', getFoodByRestuarentId);

// update food 
router.put('/update/:id', updateFood);

// delete food 
router.delete('/delete/:id', deleteFood);



//ORDER FOOD
router.post('/placeorder', placeOrder);


//ORDER Status
router.post('/statusorder/:id', checkAdmin, orderStatus);


module.exports = router