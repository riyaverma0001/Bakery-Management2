const Header = require('../model/headerSchema')
const Hero = require('../model/heroSchema')
const Welcome = require('../model/welcomeSchema')
const CakeSection = require('../model/productSchema');
const SpecialRecipe = require('../model/specialRecipeSchema')
const Service = require('../model/serviceSchema')
const MenuSection = require('../model/menuSchema')
const ClientSection = require('../model/clientSchema')
const ChefSection = require('../model/chefSchema')
const BlogSection = require('../model/blogSchema')
const Contact = require('../model/contactSchema')
const Footer = require('../model/footerSchema')

exports.getHomePage = async (req, res) => {
    // res.render('bakeryHome')
     try {
    const header = await Header.findOne();
    const hero = await Hero.findOne();
    const welcome = await Welcome.findOne();
    const cakeSection = await CakeSection.findOne();
    const special = await SpecialRecipe.findOne();
    const services = await Service.find();
    const menuSection = await MenuSection.findOne();

    const menuLeft = menuSection.items.filter(item => item.section === "left");
    const menuRight = menuSection.items.filter(item => item.section === "right");
   const clientSection = await ClientSection.findOne();
     const chefSection = await ChefSection.findOne(); 
    const blogSection = await BlogSection.findOne();
    const contact = await Contact.findOne();
    const footer = await Footer.findOne();

    res.render("bakeryHome", {
      header,
      hero,
      welcome,
      cakeSection,
      special,
      services,
      menuSection,
      menuLeft,
      menuRight,
      clientSection,
      chefSection,
      blogSection,
      contact,
      footer
    });
  } catch (err) {
    console.error(err);
    res.send("Error loading homepage");
  }
}