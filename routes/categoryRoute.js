const express = require('express')
const router = express.Router()

const { createCategory, getCategory, updateCategory, deleteCategory } = require('../controllers/categoryController')

// create categ
router.post('/create', createCategory);

// getall categ
router.get('/get', getCategory);

// update categ
router.put('/update/:id', updateCategory);

// delete categ
router.delete('/delete/:id', deleteCategory);



module.exports = router