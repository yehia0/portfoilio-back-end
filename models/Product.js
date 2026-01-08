const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  icon: String,
  description: String,
  price: String,
  image: String
});

module.exports = mongoose.model('Product', productSchema);
