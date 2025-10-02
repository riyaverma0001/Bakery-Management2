const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  sectionHeading: String,
  clients: [
    {
      clientName: String,
      feedback: String,
      image: String,
      designation: String
    }
  ]
});

const ClientSection = mongoose.model("ClientSection", clientSchema);
module.exports = ClientSection;
