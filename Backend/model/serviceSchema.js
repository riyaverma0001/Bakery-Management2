const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String
});

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service