const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Routes cho giao diện người dùng (Views)
router.get('/', productController.renderProductIndex);
router.get('/new', productController.renderNewProductForm);
router.get('/:id/edit', productController.renderEditProductForm);
router.post('/', productController.createProductFromForm);
router.put('/:id', productController.updateProductFromForm);
router.delete('/:id', productController.deleteProductFromForm);

// Routes cho API (trả về JSON)
router.get('/api', productController.getAllProductsAPI);
router.get('/api/:id', productController.getProductByIdAPI);
router.post('/api', productController.createProductAPI);
router.put('/api/:id', productController.updateProductAPI);
router.delete('/api/:id', productController.deleteProductAPI);

module.exports = router;