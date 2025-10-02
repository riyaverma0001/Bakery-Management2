const mongoose = require('mongoose')

const headerSchema = new mongoose.Schema({
  logo: String, //it will store img url
  navLinks: [{ name: String, link: String }],       //array 
  contact: {
    phone: String,
    email: String
  },
  socialIcons: [
    {
      platform: String, //name of platform like fb, twitter, etc
      image: String,    //img url
      link: String      //contact url..
    }
  ]
});

const Header = mongoose.model("Header", headerSchema);
module.exports = Header;