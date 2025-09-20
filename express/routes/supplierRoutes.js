const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Routes cho giao diện người dùng (Views)
router.get('/', supplierController.renderSupplierIndex);
router.get('/new', supplierController.renderNewSupplierForm);
router.get('/:id/edit', supplierController.renderEditSupplierForm);
router.post('/', supplierController.createSupplierFromForm);
router.put('/:id', supplierController.updateSupplierFromForm);
router.delete('/:id', supplierController.deleteSupplierFromForm);

// Routes cho API (trả về JSON)
router.get('/api', supplierController.getAllSuppliersAPI);
router.get('/api/:id', supplierController.getSupplierByIdAPI);
router.post('/api', supplierController.createSupplierAPI);
router.put('/api/:id', supplierController.updateSupplierAPI);
router.delete('/api/:id', supplierController.deleteSupplierAPI);

module.exports = router;