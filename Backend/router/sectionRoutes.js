const express = require("express");
const router = express.Router();
const sectionController = require("../controller/sectionController");

router.get("/headerData", sectionController.getHeaderData);
router.post("/addHeaderData", sectionController.addHeader);
router.post("/deleteHeaderData", sectionController.deleteHeader);
router.post("/updateHeaderData", sectionController.updateHeader);

router.get("/heroData", sectionController.getHeroData);
router.post('/addHeroData', sectionController.addHeroData)
router.post('/deleteHeroData', sectionController.deleteHeroData)
router.post('/updateHero/:id', sectionController.updateHero)

router.get("/welcomeData", sectionController.getWelcomeData);
// router.post("/addWelcomeData", sectionController.postWelcomeData);
router.post("/deleteWelcomeData", sectionController.deleteWelcomeData);
router.post("/updateWelcome/:id", sectionController.updateWelcomeData);

router.get("/productData", sectionController.getProductSectionData);   
router.post("/addProductSectionData", sectionController.addProductSection);   
router.post("/deleteProductSectionData", sectionController.deleteProductSection);   
router.post("/updateProductSection/:id", sectionController.updateProductSection);   

// router.get("/product", sectionController.getProducts);   
// router.post("/addProduct", sectionController.addProduct);
router.post("/deleteProduct", sectionController.deleteProduct);
router.post("/updateProduct/:id", sectionController.updateProduct);

router.get("/specialRecipeData", sectionController.getSpecialRecipeData);
router.post("/addSpecialRecipeData", sectionController.postSpecialRecipeData);
router.post("/deleteSpecialRecipeData", sectionController.deleteSpecialRecipeData);
router.post("/updateSpecialRecipeData", sectionController.updateSpecialRecipeData);

router.get("/serviceData", sectionController.getServiceData);
router.post('/serviceData', sectionController.postServiceForm);
router.post('/deleteServiceData', sectionController.deleteServiceData);
router.post('/updateService', sectionController.updateService);

router.get("/menuData", sectionController.getMenuData);
router.post("/menuData", sectionController.postMenuData);
router.post("/deleteMenuData", sectionController.deleteMenuData);
router.post("/updateMenuData", sectionController.updateMenuData);

router.get("/clientData", sectionController.getClientData);
router.post("/addClientData", sectionController.postClientData);
router.post("/deleteClientData", sectionController.deleteClientData);   
router.post("/updateClientData", sectionController.updateClientData);   

router.get("/chefData", sectionController.getChefData);
router.post("/addChefData", sectionController.postChefData);
router.post("/deleteChefData", sectionController.deleteChefData);
router.post("/updateChefData", sectionController.updateChefData);

router.get("/blogData", sectionController.getBlogData);
router.post("/addBlogData", sectionController.postBlogData);
router.post("/deleteBlogData", sectionController.deleteBlogData);
router.post("/updateBlogData", sectionController.updateBlogData);

router.get("/contactData", sectionController.getContactData);
router.post("/contactData", sectionController.postContactForm);
router.post("/deleteContactData", sectionController.deleteContactData);
router.post("/updateContactData", sectionController.updateContactData);

router.get("/footerData", sectionController.getFooterData);
router.post("/footerData", sectionController.postFooterData);
router.post("/deleteFooterData", sectionController.deleteFooterData);
router.post("/updateFooterData", sectionController.updateFooterData);

module.exports = router; 