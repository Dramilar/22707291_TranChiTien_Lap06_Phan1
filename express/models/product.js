const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  // Đây là trường khóa ngoại
  oid: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier', 
    required: true,
  },
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;