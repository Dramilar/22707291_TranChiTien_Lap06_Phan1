require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');

// Import các file route đã được cập nhật
const productRoutes = require('./routes/productRoutes');
const supplierRoutes = require('./routes/supplierRoutes');

const app = express();

// --- Cấu hình Middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// --- Kết nối Database ---
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Kết nối MongoDB thành công!');
  })
  .catch(err => {
    console.error('Lỗi kết nối MongoDB:', err);
    process.exit(1);
  });

// --- Định nghĩa Routes ---
app.get('/', (req, res) => {
    res.render('index');
});

// Sử dụng các Routes giao diện và API
app.use('/products', productRoutes);
app.use('/suppliers', supplierRoutes);

// --- Khởi chạy Server ---
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Máy chủ đang chạy trên cổng ${PORT}`);
});