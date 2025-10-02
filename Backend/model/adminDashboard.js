const mongoose = require('mongoose')

// const cardSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   value: { type: Number, required: true },
//   icon: String,
// });

const navbarLinkSchema = new mongoose.Schema({
  label: { type: String, required: true },
  href: { type: String, required: true },
});

const adminDashboardSchema = new mongoose.Schema({
  // cards: [cardSchema],           
  navbarLinks: [navbarLinkSchema], 
  
  welcomeMessage: {
    title: { type: String, default: "Welcome, Admin!" },
    subtitle: { type: String, default: "Manage your bakery store efficiently from here." }
  },
  
});

module.exports =  mongoose.model("AdminDashboard", adminDashboardSchema);