const Supplier = require('../models/supplier');

// --- CÁC PHƯƠNG THỨC CHO GIAO DIỆN NGƯỜI DÙNG (VIEWS) ---

// Hiển thị trang danh sách nhà cung cấp
exports.renderSupplierIndex = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('suppliers/index', { suppliers: suppliers });
    } catch (err) {
        res.status(500).send('Lỗi máy chủ khi lấy danh sách nhà cung cấp');
    }
};

// Hiển thị form tạo nhà cung cấp mới
exports.renderNewSupplierForm = (req, res) => {
    res.render('suppliers/new');
};

// Hiển thị form chỉnh sửa nhà cung cấp
exports.renderEditSupplierForm = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            return res.status(404).send('Không tìm thấy nhà cung cấp');
        }
        res.render('suppliers/edit', { supplier: supplier });
    } catch (err) {
        res.status(500).send('Lỗi máy chủ khi hiển thị form chỉnh sửa');
    }
};

// Xử lý tạo nhà cung cấp mới từ form
exports.createSupplierFromForm = async (req, res) => {
    const supplier = new Supplier({
        name: req.body.name,
        address: req.body.address,
        phone: req.body.phone
    });
    try {
        await supplier.save();
        res.redirect('/suppliers'); // Chuyển hướng về trang danh sách
    } catch (err) {
        res.status(400).send('Lỗi khi tạo nhà cung cấp: ' + err.message);
    }
};

// Xử lý cập nhật nhà cung cấp từ form
exports.updateSupplierFromForm = async (req, res) => {
    try {
        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/suppliers'); // Chuyển hướng về trang danh sách
    } catch (err) {
        res.status(400).send('Lỗi khi cập nhật nhà cung cấp: ' + err.message);
    }
};

// Xử lý xóa nhà cung cấp từ form
exports.deleteSupplierFromForm = async (req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers'); // Chuyển hướng về trang danh sách
    } catch (err) {
        res.status(500).send('Lỗi khi xóa nhà cung cấp: ' + err.message);
    }
};

// --- CÁC PHƯƠNG THỨC CHO API (TRẢ VỀ JSON) ---

// Lấy tất cả nhà cung cấp (API)
exports.getAllSuppliersAPI = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.json(suppliers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Lấy một nhà cung cấp theo ID (API)
exports.getSupplierByIdAPI = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (supplier == null) {
            return res.status(404).json({ message: 'Không tìm thấy nhà cung cấp' });
        }
        res.json(supplier);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Tạo nhà cung cấp mới (API)
exports.createSupplierAPI = async (req, res) => {
    const supplier = new Supplier({
        name: req.body.name,
        address: req.body.address,
        phone: req.body.phone,
    });
    try {
        const newSupplier = await supplier.save();
        res.status(201).json(newSupplier);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Cập nhật nhà cung cấp (API)
exports.updateSupplierAPI = async (req, res) => {
    try {
        const updatedSupplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedSupplier);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Xóa nhà cung cấp (API)
exports.deleteSupplierAPI = async (req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.json({ message: 'Đã xóa nhà cung cấp' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};