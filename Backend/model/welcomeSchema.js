const mongoose = require('mongoose')

const welcomeSectionSchema = new mongoose.Schema({
  heading: String,
  subHeading: String,
  description: String,
  buttonText: String,
  buttonLink: String,
  image: String,
});

const WelcomeSection = mongoose.model("WelcomeSection", welcomeSectionSchema);

module.exports = WelcomeSection;