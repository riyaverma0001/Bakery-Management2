const mongoose = require('mongoose')

const footerSchema = new mongoose.Schema({
  leftText: String,
  rightText: String,
  links: [
    { name: String, link: String }
  ]
});
const Footer = mongoose.model("Footer", footerSchema);

module.exports = Footer;