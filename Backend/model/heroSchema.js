const mongoose = require('mongoose')

const heroSectionSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  buttonText: String,
  buttonLink: String,
  backgroundImage: String
});

const HeroSection = mongoose.model("HeroSection", heroSectionSchema);

module.exports = HeroSection;