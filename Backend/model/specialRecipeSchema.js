const mongoose = require('mongoose')

const specialRecipeSchema = new mongoose.Schema({
  heading: String,
  description: String,
  buttonText: String,
  buttonLink: String,
  image: String,
  backgroundImage: String
});

const SpecialRecipe = mongoose.model("SpecialRecipe", specialRecipeSchema);

module.exports = SpecialRecipe;