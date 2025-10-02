const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
  aboutText: String,
  socialIcons: [
    { platform: String, image: String, link: String }
  ],
  quickLinks: [
    { name: String, link: String }
  ],
  workTimes: [
    { day: String, time: String }
  ],
  contactInfo: {
    phone: String,
    storeName: String,
    address: String,
    email: String
  }
});
const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;