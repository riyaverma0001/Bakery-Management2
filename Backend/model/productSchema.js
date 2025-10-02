const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  description: String,
  price: Number,
  mrp: Number,
  category: String,
  recipe: String,
  isAvailable: {
    type: Boolean,
    default: true
  }
});


const Product = mongoose.model("Product", productSchema);

const productSectionSchema = new mongoose.Schema({
  sectionHeading: String,
  sectionSubheading: String,
  products: [productSchema]
});

const ProductSection = mongoose.model("ProductSection", productSectionSchema);

module.exports = { ProductSection };