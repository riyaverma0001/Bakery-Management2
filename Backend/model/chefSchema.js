const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema({
  name: String,
  designation: String,
  image: String,
  bio: String
});

const chefSectionSchema = new mongoose.Schema({
  sectionHeading: String,
  sectionDescription: String,
  chefs: [chefSchema] // array of chef objects
});

const ChefSection = mongoose.model("ChefSection", chefSectionSchema);

module.exports = ChefSection;