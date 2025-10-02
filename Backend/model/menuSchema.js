const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  section: String // "left" or "right"
});

const menuSectionSchema = new mongoose.Schema({
  heading: String,      // for <h2>
  subheading: String,   // for <p>
  items: [menuItemSchema]
});

const MenuSection = mongoose.model("MenuSection", menuSectionSchema);

module.exports = MenuSection;