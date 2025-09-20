const Product = require('../models/product');
const Supplier = require('../models/supplier');

// --- CÁC PHƯƠNG THỨC CHO GIAO DIỆN NGƯỜI DÙNG (VIEWS) ---

// Hiển thị trang danh sách sản phẩm, bao gồm thông tin nhà cung cấp
exports.renderProductIndex = async (req, res) => {
    try {
        const products = await Product.find().populate('oid'); // Sử dụng populate để lấy thông tin nhà cung cấp
        res.render('products/index', { products: products });
    } catch (err) {
        res.status(500).send('Lỗi máy chủ khi lấy danh sách sản phẩm');
    }
};

// Hiển thị form tạo sản phẩm mới
exports.renderNewProductForm = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('products/new', { suppliers: suppliers });
    } catch (err) {
        res.status(500).send('Lỗi máy chủ khi hiển thị form sản phẩm');
    }
};

// Hiển thị form chỉnh sửa sản phẩm
exports.renderEditProductForm = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('oid');
        const suppliers = await Supplier.find();
        if (!product) {
            return res.status(404).send('Không tìm thấy sản phẩm');
        }
        res.render('products/edit', { product: product, suppliers: suppliers });
    } catch (err) {
        res.status(500).send('Lỗi máy chủ khi hiển thị form chỉnh sửa');
    }
};

// Xử lý tạo sản phẩm mới từ form
exports.createProductFromForm = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.redirect('/products');
    } catch (err) {
        res.status(400).send('Lỗi khi tạo sản phẩm: ' + err.message);
    }
};

// Xử lý cập nhật sản phẩm từ form
exports.updateProductFromForm = async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        res.status(400).send('Lỗi khi cập nhật sản phẩm: ' + err.message);
    }
};

// Xử lý xóa sản phẩm từ form
exports.deleteProductFromForm = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        res.status(500).send('Lỗi khi xóa sản phẩm: ' + err.message);
    }
};

// --- CÁC PHƯƠNG THỨC CHO API (TRẢ VỀ JSON) ---

// Lấy tất cả sản phẩm (API)
exports.getAllProductsAPI = async (req, res) => {
    try {
        const products = await Product.find().populate('oid');
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Lấy một sản phẩm theo ID (API)
exports.getProductByIdAPI = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('oid');
        if (!product) {
            return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Tạo sản phẩm mới (API)
exports.createProductAPI = async (req, res) => {
    try {
        const product = new Product(req.body);
        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Cập nhật sản phẩm (API)
exports.updateProductAPI = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Xóa sản phẩm (API)
exports.deleteProductAPI = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Đã xóa sản phẩm' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};