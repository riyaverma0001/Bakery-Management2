const Header = require('../model/headerSchema')
const Hero = require('../model/heroSchema')
const Welcome = require('../model/welcomeSchema')
const {ProductSection} = require('../model/productSchema')
const {Product} = require('../model/productSchema')
const SpecialRecipe = require('../model/specialRecipeSchema')
const Service = require('../model/serviceSchema')
const MenuSection = require('../model/menuSchema')
const ClientSection = require('../model/clientSchema')
const ChefSection = require('../model/chefSchema')
const BlogSection = require('../model/blogSchema')
const Contact = require('../model/contactSchema')
const Footer = require('../model/footerSchema')

const { IncomingForm } = require('formidable');
const path = require('path')
const fs = require('fs');

exports.getHeaderData = async (req, res) => {
  try {
    const headerData = await Header.find();
    res.json({ headerData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.addHeader = (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/header");

//   // Ensure folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true, // allow multiple images
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       // Parse JSON fields
//       const navLinks = fields.navLinks
//         ? JSON.parse(Array.isArray(fields.navLinks) ? fields.navLinks[0] : fields.navLinks)
//         : [];
//       const contact = fields.contact
//         ? JSON.parse(Array.isArray(fields.contact) ? fields.contact[0] : fields.contact)
//         : {};
//       const socialIcons = fields.socialIcons
//         ? JSON.parse(Array.isArray(fields.socialIcons) ? fields.socialIcons[0] : fields.socialIcons)
//         : [];

//       // Attach images to socialIcons
//       // Attach images to socialIcons safely
// Object.keys(files).forEach(key => {
//   if (key.startsWith("images")) {
//     const index = parseInt(key.match(/\d+/)[0], 10);
//     const file = Array.isArray(files[key]) ? files[key][0] : files[key]; // ensure it's a single file
//     if (!file) return; // skip if no file
//     const ext = path.extname(file.originalFilename || file.newFilename);
//     const cleanName = `${Date.now()}-social-${index}${ext}`;
//     const newPath = path.join(uploadDir, cleanName);
//     fs.renameSync(file.filepath, newPath);
//     socialIcons[index].image = `/uploads/header/${cleanName}`;
//   }
// });

//       // Handle logo
//       let logoUrl = "";
//       if (files.logo) {
//         let logoFile = Array.isArray(files.logo) ? files.logo[0] : files.logo;
//         const ext = path.extname(logoFile.originalFilename || logoFile.newFilename);
//         const cleanName = `${Date.now()}-logo${ext}`;
//         const newPath = path.join(uploadDir, cleanName);
//         fs.renameSync(logoFile.filepath, newPath);
//         logoUrl = `/uploads/header/${cleanName}`;
//       }

//       // Create new Header document
//       const header = new Header({
//         ...(logoUrl && { logo: logoUrl }),
//         navLinks,
//         contact,
//         socialIcons,
//       });

//       const savedHeader = await header.save();
//       res.status(201).json(savedHeader);
//     } catch (err) {
//       console.error("Error saving header:", err);
//       res.status(500).json({ error: err.message });
//     }
//   });
// };

exports.addHeader = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/header");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({ multiples: true, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const header = await Header.findById(fields.id);
      if (!header) return res.status(404).json({ error: "Header not found" });

      // Add Nav Links
      if (fields.navLinks) {
        const navLinksData = JSON.parse(fields.navLinks);
        header.navLinks.push(...navLinksData);
      }

      // Add Social Icons
      if (fields.socialIcons) {
        const socialIconsData = JSON.parse(fields.socialIcons);

        const updatedSocialIcons = await Promise.all(
          socialIconsData.map(async (icon, idx) => {
            let file = files[`socialIcons[${idx}][image]`];
            if (Array.isArray(file)) file = file[0];

            let imageUrl = icon.image || "";
            if (file) {
              const ext = path.extname(file.originalFilename || file.newFilename);
              const cleanName = `${Date.now()}-${icon.platform.replace(/\s+/g, "-")}${ext}`;
              const newPath = path.join(uploadDir, cleanName);
              fs.renameSync(file.filepath, newPath);
              imageUrl = `/uploads/header/${cleanName}`;
            }

            return { platform: icon.platform, link: icon.link, image: imageUrl };
          })
        );

        header.socialIcons.push(...updatedSocialIcons);
      }

      const saved = await header.save();
      res.status(200).json(saved);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
};

// exports.deleteHeader = async (req, res) => {
//    try {
//     const { id } = req.body; // we send id from frontend

//     if (!id) {
//       return res.status(400).json({ success: false, message: "Header ID is required" });
//     }

//     const deletedHeader = await Header.findByIdAndDelete(id);

//     if (!deletedHeader) {
//       return res.status(404).json({ success: false, message: "Header not found" });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Header deleted successfully",
//       data: deletedHeader,
//     });
//   } catch (error) {
//     console.error("Delete Header Error:", error);
//     res.status(500).json({ success: false, message: "Server Error", error });
//   }
// }

exports.deleteHeader = async (req, res) => {
   try {
    
    const { headerId ,type, itemId } = req.body;

    if (!["navLink", "socialIcon"].includes(type)) {
      return res.status(400).json({ error: "Invalid type" });
    }

    const header = await Header.findById(headerId);
    if (!header) return res.status(404).json({ error: "Header not found" });

    if (type === "navLink") {
      header.navLinks = header.navLinks.filter((item) => item._id.toString() !== itemId);
    } else if (type === "socialIcon") {
      header.socialIcons = header.socialIcons.filter((item) => item._id.toString() !== itemId);
    }

    await header.save();
    res.status(200).json({ message: `${type} deleted successfully` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

// exports.updateHeader = (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/header");

//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true, // allow multiple files
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       const { id } = req.params;

//       // Parse JSON fields safely
//       const navLinks = fields.navLinks
//         ? JSON.parse(Array.isArray(fields.navLinks) ? fields.navLinks[0] : fields.navLinks)
//         : [];
//       const contact = fields.contact
//         ? JSON.parse(Array.isArray(fields.contact) ? fields.contact[0] : fields.contact)
//         : {};
//       const socialIcons = fields.socialIcons
//         ? JSON.parse(Array.isArray(fields.socialIcons) ? fields.socialIcons[0] : fields.socialIcons)
//         : [];

//       // Handle social icon images
//       Object.keys(files).forEach(key => {
//         if (key.startsWith("images")) {
//           const index = parseInt(key.match(/\d+/)[0], 10);
//           const file = Array.isArray(files[key]) ? files[key][0] : files[key];
//           if (!file) return;

//           const ext = path.extname(file.originalFilename || file.newFilename);
//           const cleanName = `${Date.now()}-social-${index}${ext}`;
//           const newPath = path.join(uploadDir, cleanName);
//           fs.renameSync(file.filepath, newPath);

//           if (socialIcons[index]) socialIcons[index].image = `/uploads/header/${cleanName}`;
//         }
//       });

//       // Handle logo
//       let logoUrl;
//       if (files.logo) {
//         let logoFile = Array.isArray(files.logo) ? files.logo[0] : files.logo;
//         const ext = path.extname(logoFile.originalFilename || logoFile.newFilename);
//         const cleanName = `${Date.now()}-logo${ext}`;
//         const newPath = path.join(uploadDir, cleanName);
//         fs.renameSync(logoFile.filepath, newPath);
//         logoUrl = `/uploads/header/${cleanName}`;
//       }

//       const updatedData = {
//         ...(logoUrl && { logo: logoUrl }),
//         navLinks,
//         contact,
//         socialIcons,
//       };

//       const updatedHeader = await Header.findByIdAndUpdate(id, updatedData, { new: true });

//       if (!updatedHeader) {
//         return res.status(404).json({ error: "Header not found" });
//       }

//       res.json({ message: "✅ Header updated successfully", header: updatedHeader });
//     } catch (err) {
//       console.error("❌ Error updating header:", err);

//       // Cleanup temp files if any
//       Object.values(files).forEach(file => {
//         const f = Array.isArray(file) ? file[0] : file;
//         if (f?.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
//       });

//       res.status(500).json({ error: err.message });
//     }
//   });
// };


exports.updateHeader = async (req, res) => {
    const uploadDir = path.join(__dirname, "../uploads/header");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const form = new IncomingForm({ multiples: true, uploadDir, keepExtensions: true });

    form.parse(req, async (err, fields, files) => {
        if (err) return res.status(500).json({ error: err.message });

        try {
            const headerId = fields.id[0];
            const header = await Header.findById(headerId);
            if (!header) return res.status(404).json({ error: "Header not found" });

            const itemId = fields.itemId ? fields.itemId[0] : null;

            //handle contact info
            if (fields.contact) {
        const contactData = JSON.parse(fields.contact[0]);
        header.contact = { ...header.contact, ...contactData };
      }

       // Handle logo upload
      if (files.logo) {
        const file = Array.isArray(files.logo) ? files.logo[0] : files.logo;
        const ext = path.extname(file.originalFilename || file.newFilename);
        const cleanName = `${Date.now()}-logo${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(file.filepath, newPath);
        header.logo = `/uploads/header/${cleanName}`;
      }
            // Handle Nav Link Update
            if (fields.navLinks) {
                const navLinksData = JSON.parse(fields.navLinks[0]);
                if (itemId) {
                    const idx = header.navLinks.findIndex((n) => n._id.toString() === itemId);
                    if (idx !== -1) {
                        header.navLinks[idx] = { ...header.navLinks[idx]._doc, ...navLinksData[0] };
                    }
                } else {
                    header.navLinks.push(...navLinksData);
                }
            }

            // Handle Social Icon Update
            if (fields.socialIcons) {
                const socialIconsData = JSON.parse(fields.socialIcons[0]);
                let socialIconToUpdate = socialIconsData[0];
                let file = files.image ? (Array.isArray(files.image) ? files.image[0] : files.image) : null;

                if (file) {
                    // New file uploaded, update image URL
                    const ext = path.extname(file.originalFilename || file.newFilename);
                    const cleanName = `${Date.now()}-${socialIconToUpdate.platform.replace(/\s+/g, "-")}${ext}`;
                    const newPath = path.join(uploadDir, cleanName);
                    fs.renameSync(file.filepath, newPath);
                    socialIconToUpdate.image = `/uploads/header/${cleanName}`;
                } else {
                    // No new file, preserve old image URL
                    const existingIcon = header.socialIcons.find((s) => s._id.toString() === itemId);
                    if (existingIcon) {
                        socialIconToUpdate.image = existingIcon.image;
                    }
                }

                if (itemId) {
                    const idx = header.socialIcons.findIndex((s) => s._id.toString() === itemId);
                    if (idx !== -1) {
                        header.socialIcons[idx] = { ...header.socialIcons[idx]._doc, ...socialIconToUpdate };
                    }
                } else {
                    header.socialIcons.push(socialIconToUpdate);
                }
            }

            const saved = await header.save();
            res.status(200).json(saved);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: err.message });
        }
    });
};

exports.getHeroData = async (req, res) => {
  try {
    const heroData = await Hero.find();
    res.json({ heroData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addHeroData = async (req, res) => {
    const uploadDir = path.join(__dirname, "../uploads/hero");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // single background image
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const subtitle = Array.isArray(fields.subtitle) ? fields.subtitle[0] : fields.subtitle;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!title || !subtitle) {
        return res.status(400).json({ error: "Title and subtitle are required" });
      }

      let bgFile = files.backgroundImage;
      if (Array.isArray(bgFile)) bgFile = bgFile[0];

      let bgUrl = "";
      if (bgFile) {
        const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
        const cleanName = `${Date.now()}-hero-bg${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(bgFile.filepath, newPath);
        bgUrl = `/uploads/hero/${cleanName}`;
      }

      const hero = new Hero({
        title,
        subtitle,
        buttonText,
        buttonLink,
        backgroundImage: bgUrl,
      });

      const savedHero = await hero.save();
      res.status(201).json(savedHero);
    } catch (err) {
      console.error("Error saving hero:", err);

      if (files.backgroundImage && files.backgroundImage.filepath && fs.existsSync(files.backgroundImage.filepath)) {
        fs.unlinkSync(files.backgroundImage.filepath);
      }

      res.status(500).json({ error: err.message });
    }
  });
}

exports.deleteHeroData = async (req, res) => {
  try {
    const { id } = req.body; // we send id from frontend

    if (!id) {
      return res.status(400).json({ success: false, message: "Hero ID is required" });
    }

    const deletedHero = await Hero.findByIdAndDelete(id);

    if (!deletedHero) {
      return res.status(404).json({ success: false, message: "Hero not found" });
    }

    res.status(200).json({
      success: true,
      message: "Hero deleted successfully",
      data: deletedHero,
    });
  } catch (error) {
    console.error("Delete Hero Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateHero = async (req, res) => {
  const { id } = req.params; // hero ID from route
  const uploadDir = path.join(__dirname, "../uploads/hero");

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const subtitle = Array.isArray(fields.subtitle) ? fields.subtitle[0] : fields.subtitle;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!title || !subtitle) return res.status(400).json({ error: "Title and subtitle are required" });

      let hero = await Hero.findById(id);
      if (!hero) return res.status(404).json({ error: "Hero not found" });

      hero.title = title;
      hero.subtitle = subtitle;
      hero.buttonText = buttonText;
      hero.buttonLink = buttonLink;

      // Handle new background image if uploaded
      if (files.backgroundImage) {
        let bgFile = Array.isArray(files.backgroundImage) ? files.backgroundImage[0] : files.backgroundImage;
        const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
        const cleanName = `${Date.now()}-hero-bg${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(bgFile.filepath, newPath);
        hero.backgroundImage = `/uploads/hero/${cleanName}`;
      }

      const updatedHero = await hero.save();
      res.status(200).json(updatedHero);
    } catch (err) {
      console.error("Error updating hero:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getWelcomeData = async (req, res) => {
  try {
    const welcomeData = await Welcome.find();
    res.json({ welcomeData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postWelcomeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/welcome");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // only 1 image for welcome
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Safely handle formidable arrays
      const heading = Array.isArray(fields.heading) ? fields.heading[0] : fields.heading;
      const subHeading = Array.isArray(fields.subHeading) ? fields.subHeading[0] : fields.subHeading;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!heading || !description) {
        return res.status(400).json({ error: "Heading and description are required" });
      }

      // Handle image
      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      let imageUrl = "";
      if (imageFile) {
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/welcome/${cleanName}`;
      }

      // Save to DB
      const welcome = new Welcome({
        heading,
        subHeading,
        description,
        buttonText,
        buttonLink,
        image: imageUrl,
      });

      const savedWelcome = await welcome.save();
      res.status(201).json(savedWelcome);
    } catch (err) {
      console.error("Error saving welcome:", err);

      if (files.image && files.image.filepath && fs.existsSync(files.image.filepath)) {
        fs.unlinkSync(files.image.filepath); // cleanup temp file
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.updateWelcomeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/welcome");

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: "Welcome section ID required" });

      const heading = Array.isArray(fields.heading) ? fields.heading[0] : fields.heading;
      const subHeading = Array.isArray(fields.subHeading) ? fields.subHeading[0] : fields.subHeading;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      const welcome = await Welcome.findById(id);
      if (!welcome) return res.status(404).json({ error: "Welcome section not found" });

      // Handle image
      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (imageFile) {
        if (welcome.image && fs.existsSync(path.join(__dirname, "../", welcome.image))) {
          fs.unlinkSync(path.join(__dirname, "../", welcome.image)); // remove old image
        }
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(imageFile.filepath, newPath);
        welcome.image = `/uploads/welcome/${cleanName}`;
      }

      // Update fields
      welcome.heading = heading || welcome.heading;
      welcome.subHeading = subHeading || welcome.subHeading;
      welcome.description = description || welcome.description;
      welcome.buttonText = buttonText || welcome.buttonText;
      welcome.buttonLink = buttonLink || welcome.buttonLink;

      const updated = await welcome.save();
      res.json(updated);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });
};

exports.deleteWelcomeData = async (req, res) => {
  try {
    const { id } = req.body; // we send id from frontend

    if (!id) {
      return res.status(400).json({ success: false, message: "Welcome ID is required" });
    }

    const deletedWelcome = await Welcome.findByIdAndDelete(id);

    if (!deletedWelcome) {
      return res.status(404).json({ success: false, message: "Welcome section not found" });
    }

    res.status(200).json({
      success: true,
      message: "Welcome deleted successfully",
      data: deletedWelcome,
    });
  } catch (error) {
    console.error("Delete welcome Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

// renamed method for Product
exports.getProducts = async (req, res) => {
  try {
    // populate products so frontend gets full product info, not just IDs
    const productData = await Product.find();
    res.json({ productData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductSectionData = async (req, res) => {
  try {
    // populate products so frontend gets full product info, not just IDs
    const productData = await ProductSection.find().populate("products");
    const productCount = productData.reduce(
      (acc, section) => acc + (section.products?.length || 0),
      0
    );
    res.json({ productData , productCount});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addProductSection = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/products");

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });
      console.log("sectionId")

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionId = fields.sectionId;
      // console.log("jkhgi",sectionId)
      if (!sectionId) {
        return res.status(400).json({ error: "sectionId is required" });
      }

      // handle image upload
      let imageUrl = "";
      if (files.image) {
        const imageFile = files.image;
        //console.log(imageFile)

        let filename = imageFile[0].originalFilename 
// console.log("filename",filename)
        if (filename) {

         // const ext = path.extname(filename);
          // const cleanName = `${Date.now()}-${(fields.name || "product")
          //   .toLowerCase()
          //   .replace(/\s+/g, "-")}${ext}`;
          //   console.log("cleanName")
           const newPath = path.join(uploadDir, filename);
          //  console.log(newPath)

         fs.renameSync(imageFile[0].filepath,newPath);
          imageUrl = `/uploads/products/${filename}`;
        }
      }

      // ✅ Build product object
      const newProduct = {
        name: fields.name.toString(),
        description: fields.description.toString(),
        price: fields.price.toString(),
        mrp: fields.mrp.toString(),
        category: fields.category.toString(),
        recipe: fields.recipe.toString(),
        isAvailable: fields.isAvailable.toString() !== "false",
        image: imageUrl.toString(),
      };
//console.log("newProduct",newProduct)
      // ✅ Find section and push new product
      const section = await ProductSection.findById(sectionId);
      // console.log(section)

      if (!section) {
        return res.status(404).json({ error: "Section not found" });
      }

      section.products.push(newProduct);
      await section.save();

      res.status(201).json({
        message: "Product added successfully",
        product: newProduct,
        section,
      });
    } catch (error) {
      console.error("Error adding product:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
};

exports.deleteProductSection = async (req, res) => {
    try {
    const { sectionId, productId } = req.body;

    console.log('section id', sectionId)
    console.log('product id', productId)
    if (!sectionId || !productId) {
      return res.status(400).json({
        success: false,
        message: "Both section ID and product ID are required",
      });
    }

    // Pull the client from the array
    const updatedSection = await ProductSection.findByIdAndUpdate(
      sectionId,
      { $pull: { products: { _id: productId } } },
      { new: true }
    );
    console.log('updated section', updatedSection)

    if (!updatedSection) {
      return res.status(404).json({
        success: false,
        message: "Product section not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Delete Product Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateProductSection = async (req, res) => {
  try {
    const { id } = req.params;
    const { sectionHeading, sectionSubheading, products } = req.body;

    const updatedSection = await ProductSection.findByIdAndUpdate(
      id,
      {
        sectionHeading,
        sectionSubheading,
        products,
      },
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({ error: "Product section not found" });
    }

    res.status(200).json({
      message: "Product section updated successfully",
      productSection: updatedSection,
    });
  } catch (error) {
    console.error("Error updating product section:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.addProduct = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/products");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false, // single image
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Handle formidable v3+ arrays
      const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const price = Array.isArray(fields.price) ? parseFloat(fields.price[0]) : parseFloat(fields.price);
      const mrp = Array.isArray(fields.mrp) ? parseFloat(fields.mrp[0]) : parseFloat(fields.mrp);
      const category = Array.isArray(fields.category) ? fields.category[0] : fields.category;
      const recipe = Array.isArray(fields.recipe) ? fields.recipe[0] : fields.recipe;
      const isAvailable = Array.isArray(fields.isAvailable)
        ? fields.isAvailable[0] === "true"
        : fields.isAvailable === "true";

      if (!name || !price || !category) {
        return res.status(400).json({ error: "Name, price, and category are required" });
      }

      // 🔍 Check if product already exists by name (case-insensitive)
      const existingProduct = await Product.findOne({ name: { $regex: new RegExp("^" + name + "$", "i") } });
      if (existingProduct) {
        return res.status(400).json({ error: "Product already exists with this name" });
      }

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      let imageUrl = "";
      if (imageFile) {
        // Clean filename
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/products/${cleanName}`;
      }

      // Create Product
      const product = new Product({
        name,
        description,
        price,
        mrp,
        category,
        recipe,
        isAvailable,
        image: imageUrl,
      });

      const savedProduct = await product.save();
      res.status(201).json(savedProduct);
    } catch (err) {
      console.error("Error saving product:", err);

      if (files.image && files.image.filepath && fs.existsSync(files.image.filepath)) {
        fs.unlinkSync(files.image.filepath); // cleanup temp file
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteProduct = async   (req, res) => {
  try {
    const { id } = req.body;  // id will come in body since it's POST

    if (!id) {
      return res.status(400).json({ error: "Product ID is required" });
    }

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted successfully", deleted });
  } catch (error) {
    console.error("❌ Error deleting product:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

// exports.updateProduct = (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/products");

//   // Ensure folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: false,
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       const { id } = req.params;

//       // Handle formidable arrays
//       const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
//       const description = Array.isArray(fields.description)
//         ? fields.description[0]
//         : fields.description;
//       const price = Array.isArray(fields.price)
//         ? parseFloat(fields.price[0])
//         : parseFloat(fields.price);
//       const mrp = Array.isArray(fields.mrp)
//         ? parseFloat(fields.mrp[0])
//         : parseFloat(fields.mrp);
//       const category = Array.isArray(fields.category)
//         ? fields.category[0]
//         : fields.category;
//       const recipe = Array.isArray(fields.recipe) ? fields.recipe[0] : fields.recipe;
//       const isAvailable = Array.isArray(fields.isAvailable)
//         ? fields.isAvailable[0] === "true"
//         : fields.isAvailable === "true";

//       let updatedData = {
//         name,
//         description,
//         price,
//         mrp,
//         category,
//         recipe,
//         isAvailable,
//       };

//       // Handle image upload
//       let imageFile = files.image;
//       if (Array.isArray(imageFile)) imageFile = imageFile[0];

//       if (imageFile) {
//         const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
//         const cleanName = `${Date.now()}-${name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
//         const newPath = path.join(uploadDir, cleanName);

//         fs.renameSync(imageFile.filepath, newPath);
//         updatedData.image = `/uploads/products/${cleanName}`;
//       }

//       // Update product in DB
//       const updatedProduct = await Product.findByIdAndUpdate(id, updatedData, { new: true });

//       if (!updatedProduct) {
//         return res.status(404).json({ error: "Product not found" });
//       }

//       res.json({ message: "✅ Product updated successfully", product: updatedProduct });
//     } catch (err) {
//       console.error("❌ Error updating product:", err);

//       // cleanup temp file if exists
//       if (files.image && files.image.filepath && fs.existsSync(files.image.filepath)) {
//         fs.unlinkSync(files.image.filepath);
//       }

//       res.status(500).json({ error: err.message });
//     }
//   });
// };

exports.updateProduct = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/products");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const { id } = req.params; // product id, not section id

      // Parse fields safely
      const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
      const description = Array.isArray(fields.description)
        ? fields.description[0]
        : fields.description;
      const price = parseFloat(Array.isArray(fields.price) ? fields.price[0] : fields.price) || 0;
      const mrp = parseFloat(Array.isArray(fields.mrp) ? fields.mrp[0] : fields.mrp) || 0;
      const category = Array.isArray(fields.category) ? fields.category[0] : fields.category;
      const recipe = Array.isArray(fields.recipe) ? fields.recipe[0] : fields.recipe;
      const isAvailable =
        (Array.isArray(fields.isAvailable) ? fields.isAvailable[0] : fields.isAvailable) === "true";

      let updatedData = { name, description, price, mrp, category, recipe, isAvailable };

      // Handle image upload if provided
      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (imageFile) {
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);
        updatedData.image = `/uploads/products/${cleanName}`;
      }

      // Find the section that contains the product
      const section = await ProductSection.findOne({ "products._id": id });
      if (!section) return res.status(404).json({ error: "Product not found in any section" });

      // Find the product inside products[]
      const product = section.products.id(id);
      if (!product) return res.status(404).json({ error: "Product not found" });

      // Update product fields
      Object.assign(product, updatedData);

      await section.save();

      res.json({ message: "✅ Product updated successfully", product });
    } catch (err) {
      console.error("❌ Error updating product:", err);
      if (files.image?.filepath && fs.existsSync(files.image.filepath))
        fs.unlinkSync(files.image.filepath);
      res.status(500).json({ error: err.message });
    }
  });
};


exports.getSpecialRecipeData = async (req, res) => {
  try {
    const specialRecipeData = await SpecialRecipe.find();
    res.json({ specialRecipeData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postSpecialRecipeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/special-recipe");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // allow multiple files
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Extract fields safely
      const heading = Array.isArray(fields.heading) ? fields.heading[0] : fields.heading;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;
      const buttonText = Array.isArray(fields.buttonText) ? fields.buttonText[0] : fields.buttonText;
      const buttonLink = Array.isArray(fields.buttonLink) ? fields.buttonLink[0] : fields.buttonLink;

      if (!heading || !description) {
        return res.status(400).json({ error: "Heading and description are required" });
      }

      // Handle image
      let imageUrl = null;
      let bgImageUrl = null;

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (imageFile) {
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-image-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(imageFile.filepath, newPath);
        imageUrl = `/uploads/special-recipe/${cleanName}`;
      }

      // Handle background image
      let bgFile = files.backgroundImage;
      if (Array.isArray(bgFile)) bgFile = bgFile[0];

      if (bgFile) {
        const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
        const cleanName = `${Date.now()}-bg-${heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(bgFile.filepath, newPath);
        bgImageUrl = `/uploads/special-recipe/${cleanName}`;
      }

      // Save to DB
      const specialRecipe = new SpecialRecipe({
        heading,
        description,
        buttonText,
        buttonLink,
        image: imageUrl,
        backgroundImage: bgImageUrl,
      });

      const savedRecipe = await specialRecipe.save();
      res.status(201).json(savedRecipe);
    } catch (err) {
      console.error("Error saving special recipe:", err);

      // Clean up temp files if error happens
      if (files.image && files.image.filepath) {
        fs.unlinkSync(files.image.filepath);
      }
      if (files.backgroundImage && files.backgroundImage.filepath) {
        fs.unlinkSync(files.backgroundImage.filepath);
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteSpecialRecipeData = async (req, res) => {
    try {
    const { id } = req.body; // we send id from frontend

    if (!id) {
      return res.status(400).json({ success: false, message: "Special Recipe section ID is required" });
    }

    const deletedSpecialRecipe = await SpecialRecipe.findByIdAndDelete(id);

    if (!deletedSpecialRecipe) {
      return res.status(404).json({ success: false, message: "Special Recipe section not found" });
    }

    res.status(200).json({
      success: true,
      message: "Special Recipe Section deleted successfully",
      data: deletedSpecialRecipe,
    });
  } catch (error) {
    console.error("Delete Special Recipe Section Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateSpecialRecipeData = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/special-recipe");

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: true,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      let { recipeId, heading, description, buttonText, buttonLink } = fields;

      if (!recipeId) return res.status(400).json({ error: "recipeId is required" });

      const recipe = await SpecialRecipe.findById(recipeId);
      if (!recipe) return res.status(404).json({ error: "Recipe not found" });

      // Extract single values if arrays
      heading = Array.isArray(heading) ? heading[0] : heading;
      description = Array.isArray(description) ? description[0] : description;
      buttonText = Array.isArray(buttonText) ? buttonText[0] : buttonText;
      buttonLink = Array.isArray(buttonLink) ? buttonLink[0] : buttonLink;

      if (heading) recipe.heading = heading;
      if (description) recipe.description = description;
      if (buttonText) recipe.buttonText = buttonText;
      if (buttonLink) recipe.buttonLink = buttonLink;

      // Handle image
      if (files.image) {
        let imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
        if (imageFile.size > 0) {
          const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
          const cleanName = `${Date.now()}-image-${recipe.heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(imageFile.filepath, newPath);
          recipe.image = `/uploads/special-recipe/${cleanName}`;
        }
      }

      // Handle background image
      if (files.backgroundImage) {
        let bgFile = Array.isArray(files.backgroundImage) ? files.backgroundImage[0] : files.backgroundImage;
        if (bgFile.size > 0) {
          const ext = path.extname(bgFile.originalFilename || bgFile.newFilename);
          const cleanName = `${Date.now()}-bg-${recipe.heading.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(bgFile.filepath, newPath);
          recipe.backgroundImage = `/uploads/special-recipe/${cleanName}`;
        }
      }

      const updatedRecipe = await recipe.save();
      res.status(200).json({ message: "Special Recipe updated successfully", recipe: updatedRecipe });
    } catch (err) {
      console.error("Error updating special recipe:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getServiceData = async (req, res) => {
  try {
    const serviceData = await Service.find();
    res.json({ serviceData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postServiceForm = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/service");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      // Handle arrays for formidable v3+
      const title = Array.isArray(fields.title) ? fields.title[0] : fields.title;
      const description = Array.isArray(fields.description) ? fields.description[0] : fields.description;

      if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
      }

      let imageFile = files.image;
      if (Array.isArray(imageFile)) imageFile = imageFile[0];

      if (!imageFile) {
        return res.status(400).json({ error: "No image uploaded" });
      }

      // Clean filename
      const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
      const cleanName = `${Date.now()}-${title.toLowerCase().replace(/\s+/g, '-')}${ext}`;
      const newPath = path.join(uploadDir, cleanName);

      fs.renameSync(imageFile.filepath, newPath);

      const imageUrl = `/uploads/service/${cleanName}`;

      const service = new Service({ title, description, image: imageUrl });
      const savedService = await service.save();

      res.status(201).json(savedService);
    } catch (err) {
      console.error("Error saving service:", err);
      if (files.image && files.image.filepath) {
        fs.unlinkSync(files.image.filepath);
      }
      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteServiceData = async (req, res) => {
   try {
    const { id } = req.body; // we send id from frontend

    if (!id) {
      return res.status(400).json({ success: false, message: "Service section ID is required" });
    }

    const deletedService = await Service.findByIdAndDelete(id);

    if (!deletedService) {
      return res.status(404).json({ success: false, message: "Service section not found" });
    }

    res.status(200).json({
      success: true,
      message: "Service Section deleted successfully",
      data: deletedService,
    });
  } catch (error) {
    console.error("Delete Service Section Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateService = (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/service");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({ multiples: false, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      let { serviceId, title, description } = fields;

      serviceId = Array.isArray(serviceId) ? serviceId[0] : serviceId;
      title = Array.isArray(title) ? title[0] : title;
      description = Array.isArray(description) ? description[0] : description;

      if (!serviceId) return res.status(400).json({ error: "Service ID is required" });

      const service = await Service.findById(serviceId);
      if (!service) return res.status(404).json({ error: "Service not found" });

      // Update text fields
      if (title) service.title = title;
      if (description) service.description = description;

      // Handle image upload
      if (files.image) {
        let imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
        if (imageFile && imageFile.size > 0) {
          const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
          const cleanName = `${Date.now()}-${title.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(imageFile.filepath, newPath);
          service.image = `/uploads/service/${cleanName}`;
        }
      }

      await service.save();
      res.status(200).json({ message: "Service updated successfully", service });
    } catch (err) {
      console.error("Error updating service:", err);
      res.status(500).json({ error: err.message });
    }
  });
};


exports.getMenuData = async (req, res) => {
  try {
    const menuData = await MenuSection.find();
    res.json({ menuData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postMenuData = async (req, res) => {
   try {
    const { sectionId, items } = req.body;

    if (!sectionId || !Array.isArray(items)) {
      return res.status(400).json({ message: "Section ID and items are required" });
    }

    // Find the existing section
    const section = await MenuSection.findById(sectionId);
    if (!section) {
      return res.status(404).json({ message: "Menu section not found" });
    }

    // Add new items to the existing array
    section.items.push(...items);

    const updatedSection = await section.save();
    res.status(200).json(updatedSection);
  } catch (error) {
    console.error("Error adding items to menu section:", error);
    res.status(500).json({ message: error.message });
  }
}

exports.deleteMenuData = async (req, res) => {
  try {
    const { sectionId, menuId } = req.body;

    if (!sectionId || !menuId) {
      return res.status(400).json({
        success: false,
        message: "Both section ID and menu ID are required",
      });
    }

    // Pull the client from the array
    const updatedSection = await MenuSection.findByIdAndUpdate(
      sectionId,
      { $pull: { items: { _id: menuId } } },
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({
        success: false,
        message: "Menu section not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Delete Menu Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateMenuData = async (req, res) => {
  try {
    const { sectionId, items } = req.body;

    if (!sectionId || !Array.isArray(items)) {
      return res.status(400).json({ message: "Section ID and items are required" });
    }

    // Find the existing section
    const section = await MenuSection.findById(sectionId);
    if (!section) {
      return res.status(404).json({ message: "Menu section not found" });
    }

    // Update each item in section.items based on _id
    items.forEach((updatedItem) => {
      if (updatedItem._id) {
        // Existing item, find and update
        const existingItem = section.items.id(updatedItem._id);
        if (existingItem) {
          existingItem.name = updatedItem.name || existingItem.name;
          existingItem.description = updatedItem.description || existingItem.description;
          existingItem.price = updatedItem.price !== undefined ? updatedItem.price : existingItem.price;
          existingItem.section = updatedItem.section || existingItem.section;
        }
      } else {
        // New item, push to section
        section.items.push(updatedItem);
      }
    });

    const updatedSection = await section.save();
    res.status(200).json(updatedSection);

  } catch (error) {
    console.error("Error updating menu section:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.getClientData = async (req, res) => {
  try {
    const clientData = await ClientSection.find();
    
    res.json({ clientData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postClientData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/clients");

  // Ensure folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true, // since clients can have multiple images
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionId = fields.sectionId || null; // check if adding clients to existing section

      // Fields for multiple clients will come as arrays
      const clientNames = Array.isArray(fields.clientName)
        ? fields.clientName
        : [fields.clientName];
      const feedbacks = Array.isArray(fields.feedback)
        ? fields.feedback
        : [fields.feedback];
      const designations = Array.isArray(fields.designation)
        ? fields.designation
        : [fields.designation];

      // Handle multiple images
      let images = [];
      if (files.image) {
        const imageFiles = Array.isArray(files.image) ? files.image : [files.image];

        images = imageFiles.map((imageFile, idx) => {
          const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
          const cleanName = `${Date.now()}-${clientNames[idx]
            .toLowerCase()
            .replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);

          fs.renameSync(imageFile.filepath, newPath);

          return `/uploads/clients/${cleanName}`;
        });
      }

      // Combine all into clients array
      const clients = clientNames.map((name, idx) => ({
        clientName: name,
        feedback: feedbacks[idx] || "",
        designation: designations[idx] || "",
        image: images[idx] || "",
      }));

      let savedClientSection;

      if (sectionId) {
        // Add clients to existing section
        const section = await ClientSection.findById(sectionId);
        if (!section) {
          return res.status(404).json({ error: "Client section not found" });
        }

        section.clients.push(...clients); // add new clients
        savedClientSection = await section.save();
      } else {
        // Create new client section with heading
        const sectionHeading = Array.isArray(fields.sectionHeading)
          ? fields.sectionHeading[0]
          : fields.sectionHeading;

        if (!sectionHeading) {
          return res.status(400).json({ error: "Section heading is required" });
        }

        const clientSection = new ClientSection({
          sectionHeading,
          clients,
        });

        savedClientSection = await clientSection.save();
      }

      res.status(201).json(savedClientSection);
    } catch (err) {
      console.error("Error saving client section:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteClientData = async (req, res) => {
  try {
    const { sectionId, clientId } = req.body;

    if (!sectionId || !clientId) {
      return res.status(400).json({
        success: false,
        message: "Both section ID and client ID are required",
      });
    }

    // Pull the client from the array
    const updatedSection = await ClientSection.findByIdAndUpdate(
      sectionId,
      { $pull: { clients: { _id: clientId } } },
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({
        success: false,
        message: "Client section not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Client deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Delete Client Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}



// exports.updateClientData = async (req, res) => {
//   try {
//     const form = new IncomingForm({
//       multiples: false,
//       keepExtensions: true,
//       uploadDir: path.join(__dirname, "../uploads/clients"),
//     });

//     form.parse(req, async (err, fields, files) => {
//       if (err) return res.status(500).json({ success: false, message: err.message });

//       const { sectionId, clientId, clientName, designation, feedback } = fields;

//       if (!sectionId || !clientId)
//         return res.status(400).json({ success: false, message: "Section ID and Client ID are required" });

//       const section = await ClientSection.findById(sectionId);
//       if (!section) return res.status(404).json({ success: false, message: "Section not found" });

//       // Find client inside array
//       const clientIndex = section.clients.findIndex((c) => c._id.toString() === clientId);
//       if (clientIndex === -1) return res.status(404).json({ success: false, message: "Client not found" });

//       // Update fields
//       section.clients[clientIndex].clientName = clientName || section.clients[clientIndex].clientName;
//       section.clients[clientIndex].designation = designation || section.clients[clientIndex].designation;
//       section.clients[clientIndex].feedback = feedback || section.clients[clientIndex].feedback;

//       // Update image if uploaded
//       if (files.image) {
//         const imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
//         const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
//         const cleanName = `${Date.now()}-${clientName.toLowerCase().replace(/\s+/g, "-")}${ext}`;
//         const newPath = path.join(form.uploadDir, cleanName);

//         fs.renameSync(imageFile.filepath, newPath);
//         section.clients[clientIndex].image = `/uploads/clients/${cleanName}`;
//       }

//       await section.save();

//       res.status(200).json({ success: true, message: "Client updated successfully", data: section });
//     });
//   } catch (error) {
//     console.error("Update Client Error:", error);
//     res.status(500).json({ success: false, message: "Server Error", error });
//   }
// }

exports.updateClientData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/clients");

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      let { sectionId, clientId, clientName, feedback, designation } = fields;

      sectionId = Array.isArray(sectionId) ? sectionId[0] : sectionId;
      clientId = Array.isArray(clientId) ? clientId[0] : clientId;
      clientName = Array.isArray(clientName) ? clientName[0] : clientName;
      feedback = Array.isArray(feedback) ? feedback[0] : feedback;
      designation = Array.isArray(designation) ? designation[0] : designation;

      if (!sectionId || !clientId) {
        return res.status(400).json({ error: "sectionId and clientId are required" });
      }

      // Find section
      const section = await ClientSection.findById(sectionId);
      if (!section) return res.status(404).json({ error: "Client section not found" });

      // Find client
      const client = section.clients.id(clientId);
      if (!client) return res.status(404).json({ error: "Client not found" });

      // Update text fields
      if (clientName) client.clientName = clientName;
      if (feedback) client.feedback = feedback;
      if (designation) client.designation = designation;

      // Update image if new file uploaded
      if (files.image && files.image[0] && files.image[0].size > 0) {
        let imageFile = files.image[0];
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${clientName.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(imageFile.filepath, newPath);

        client.image = `/uploads/clients/${cleanName}`;
      }

      await section.save();

      res.status(200).json({ message: "Client updated successfully", section });
    } catch (err) {
      console.error("Error updating client:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getChefData = async (req, res) => {
  try {
    const chefData = await ChefSection.find();
    res.json({ chefData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.postChefData = async (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/chefs");

//   // Ensure upload folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true,
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       const sectionId = fields.sectionId || null;

//       // Parse chefs array from frontend
//       const chefsData = fields.chefs
//         ? JSON.parse(Array.isArray(fields.chefs) ? fields.chefs[0] : fields.chefs)
//         : [];

//       if (!Array.isArray(chefsData) || chefsData.length === 0) {
//         return res.status(400).json({ error: "At least one chef is required" });
//       }

//       // Process uploaded images
//       chefsData.forEach((chef, index) => {
//         const fileKey = `images[${index}]`;
//         if (files[fileKey]) {
//           let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
//           const ext = path.extname(file.originalFilename || file.newFilename);
//           const cleanName = `${Date.now()}-${chef.name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
//           const newPath = path.join(uploadDir, cleanName);
//           fs.renameSync(file.filepath, newPath);
//           chef.image = `/uploads/chefs/${cleanName}`;
//         }
//       });

//       let savedChefSection;

//       if (sectionId) {
//         // Add chefs to existing section
//         const section = await ChefSection.findById(sectionId);
//         if (!section) return res.status(404).json({ error: "Chef section not found" });

//         section.chefs.push(...chefsData); // add new chefs
//         savedChefSection = await section.save();
//       } else {
//         // Create new section
//         const sectionHeading = fields.sectionHeading
//           ? Array.isArray(fields.sectionHeading)
//             ? fields.sectionHeading[0]
//             : fields.sectionHeading
//           : "Our Chefs";

//         const sectionDescription = fields.sectionDescription
//           ? Array.isArray(fields.sectionDescription)
//             ? fields.sectionDescription[0]
//             : fields.sectionDescription
//           : "Meet our expert chefs";

//         const chefSection = new ChefSection({
//           sectionHeading,
//           sectionDescription,
//           chefs: chefsData,
//         });

//         savedChefSection = await chefSection.save();
//       }

//       res.status(201).json(savedChefSection);
//     } catch (err) {
//       console.error("Error saving chef:", err);

//       // Clean up uploaded files on error
//       Object.values(files).forEach(file => {
//         const f = Array.isArray(file) ? file[0] : file;
//         if (f && f.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
//       });

//       res.status(500).json({ error: err.message });
//     }
//   });
// };

exports.postChefData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/chefs");

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: true,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionId = fields.sectionId;
      if (!sectionId) return res.status(400).json({ error: "sectionId is required" });

      const section = await ChefSection.findById(sectionId);
      if (!section) return res.status(404).json({ error: "Chef section not found" });

      // Parse chefs array from frontend
      const chefsData = fields.chefs
        ? JSON.parse(Array.isArray(fields.chefs) ? fields.chefs[0] : fields.chefs)
        : [];

      if (!Array.isArray(chefsData) || chefsData.length === 0)
        return res.status(400).json({ error: "At least one chef is required" });

      // Process uploaded images
      chefsData.forEach((chef, index) => {
        const fileKey = `images[${index}]`;
        if (files[fileKey]) {
          let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-${chef.name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          chef.image = `/uploads/chefs/${cleanName}`;
        }
      });

      // Add chefs to existing section
      section.chefs.push(...chefsData);
      const savedSection = await section.save();

      res.status(201).json(savedSection);
    } catch (err) {
      console.error("Error adding chef:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.updateChefData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/chefs");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({ multiples: true, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      let { sectionId, chefId, name, designation, bio } = fields;

      // Ensure single values if arrays
      sectionId = Array.isArray(sectionId) ? sectionId[0] : sectionId;
      chefId = Array.isArray(chefId) ? chefId[0] : chefId;
      name = Array.isArray(name) ? name[0] : name;
      designation = Array.isArray(designation) ? designation[0] : designation;
      bio = Array.isArray(bio) ? bio[0] : bio;

      if (!sectionId || !chefId) return res.status(400).json({ error: "sectionId and chefId are required" });

      const section = await ChefSection.findById(sectionId);
      if (!section) return res.status(404).json({ error: "Chef section not found" });

      const chef = section.chefs.id(chefId);
      if (!chef) return res.status(404).json({ error: "Chef not found" });

      // Update text fields
      if (name) chef.name = name;
      if (designation) chef.designation = designation;
      if (bio) chef.bio = bio;

      // Update image **only if new file uploaded**
      if (files.image && files.image[0] && files.image[0].size > 0) {
        const imageFile = files.image[0];
        const ext = path.extname(imageFile.originalFilename || imageFile.newFilename);
        const cleanName = `${Date.now()}-${name.toLowerCase().replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);
        fs.renameSync(imageFile.filepath, newPath);
        chef.image = `/uploads/chefs/${cleanName}`;
      }

      await section.save();
      res.status(200).json({ message: "Chef updated successfully", section });
    } catch (err) {
      console.error("Error updating chef:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteChefData = async (req, res) => {
  try {
    const { sectionId, chefId } = req.body;

    if (!sectionId || !chefId) {
      return res.status(400).json({
        success: false,
        message: "Both section ID and chef ID are required",
      });
    }

    // Pull the client from the array
    const updatedSection = await ChefSection.findByIdAndUpdate(
      sectionId,
      { $pull: { chefs: { _id: chefId } } },
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({
        success: false,
        message: "Chef section not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Chef deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Delete Chef Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.getBlogData = async (req, res) => {
  try {
    const blogData = await BlogSection.find();
    res.json({ blogData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.postBlogData = async (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/blogs");

//   // Ensure upload folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true, // allow multiple files
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       // Handle section fields
//       const sectionHeading = fields.sectionHeading
//         ? Array.isArray(fields.sectionHeading)
//           ? fields.sectionHeading[0]
//           : fields.sectionHeading
//         : "Latest Blog";

//       const sectionSubheading = fields.sectionSubheading
//         ? Array.isArray(fields.sectionSubheading)
//           ? fields.sectionSubheading[0]
//           : fields.sectionSubheading
//         : "an turn into your instructor your helper, your";

//       const bgText = fields.bgText
//         ? Array.isArray(fields.bgText)
//           ? fields.bgText[0]
//           : fields.bgText
//         : "Best ways to create an extra ordinary cake";

//       // Background image handling
//       let bgImage = null;
//       if (files.bgImage) {
//         let file = Array.isArray(files.bgImage) ? files.bgImage[0] : files.bgImage;
//         const ext = path.extname(file.originalFilename || file.newFilename);
//         const cleanName = `${Date.now()}-bg${ext}`;
//         const newPath = path.join(uploadDir, cleanName);
//         fs.renameSync(file.filepath, newPath);
//         bgImage = `/uploads/blogs/${cleanName}`;
//       }

//       // Parse blogs array from frontend
//       const blogsData = fields.blogs
//         ? JSON.parse(Array.isArray(fields.blogs) ? fields.blogs[0] : fields.blogs)
//         : [];

//       if (!Array.isArray(blogsData) || blogsData.length === 0) {
//         return res.status(400).json({ error: "At least one blog is required" });
//       }

//       // Process each blog’s image
//       blogsData.forEach((blog, index) => {
//         const fileKey = `blogImages[${index}]`; // expect frontend to send like this
//         if (files[fileKey]) {
//           let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
//           const ext = path.extname(file.originalFilename || file.newFilename);
//           const cleanName = `${Date.now()}-${blog.title.toLowerCase().replace(/\s+/g, "-")}${ext}`;
//           const newPath = path.join(uploadDir, cleanName);
//           fs.renameSync(file.filepath, newPath);
//           blog.image = `/uploads/blogs/${cleanName}`;
//         }
//       });

//       // Create new BlogSection document
//       const blogSection = new BlogSection({
//         sectionHeading,
//         sectionSubheading,
//         bgText,
//         bgImage,
//         blogs: blogsData,
//       });

//       const savedBlogSection = await blogSection.save();
//       res.status(201).json(savedBlogSection);
//     } catch (err) {
//       console.error("Error saving blog:", err);

//       // Clean up uploaded files on error
//       Object.values(files).forEach(file => {
//         const f = Array.isArray(file) ? file[0] : file;
//         if (f && f.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
//       });

//       res.status(500).json({ error: err.message });
//     }
//   });
// };

exports.postBlogData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/blogs");

  // Ensure upload folder exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = new IncomingForm({
    multiples: true,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionId = fields.sectionId || null;

      // Parse blogs array from frontend
      const blogsData = fields.blogs
        ? JSON.parse(Array.isArray(fields.blogs) ? fields.blogs[0] : fields.blogs)
        : [];

      if (!Array.isArray(blogsData) || blogsData.length === 0) {
        return res.status(400).json({ error: "At least one blog is required" });
      }

      // Process uploaded images for blogs
      blogsData.forEach((blog, index) => {
        const fileKey = `blogImages[${index}]`;
        if (files[fileKey]) {
          let file = Array.isArray(files[fileKey]) ? files[fileKey][0] : files[fileKey];
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-${blog.title.toLowerCase().replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          blog.image = `/uploads/blogs/${cleanName}`;
        }
      });

      let savedBlogSection;

      if (sectionId) {
        // Add blogs to existing section
        const section = await BlogSection.findById(sectionId);
        if (!section) return res.status(404).json({ error: "Blog section not found" });

        section.blogs.push(...blogsData); // add new blogs
        savedBlogSection = await section.save();
      } else {
        // Create new section (only first time)
        const sectionHeading = fields.sectionHeading
          ? Array.isArray(fields.sectionHeading)
            ? fields.sectionHeading[0]
            : fields.sectionHeading
          : "Latest Blog";

        const sectionSubheading = fields.sectionSubheading
          ? Array.isArray(fields.sectionSubheading)
            ? fields.sectionSubheading[0]
            : fields.sectionSubheading
          : "an turn into your instructor your helper, your";

        const bgText = fields.bgText
          ? Array.isArray(fields.bgText)
            ? fields.bgText[0]
            : fields.bgText
          : "Best ways to create an extra ordinary cake";

        // Background image handling
        let bgImage = null;
        if (files.bgImage) {
          let file = Array.isArray(files.bgImage) ? files.bgImage[0] : files.bgImage;
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-bg${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          bgImage = `/uploads/blogs/${cleanName}`;
        }

        const blogSection = new BlogSection({
          sectionHeading,
          sectionSubheading,
          bgText,
          bgImage,
          blogs: blogsData,
        });

        savedBlogSection = await blogSection.save();
      }

      res.status(201).json(savedBlogSection);
    } catch (err) {
      console.error("Error saving blog:", err);

      // Clean up uploaded files on error
      Object.values(files).forEach(file => {
        const f = Array.isArray(file) ? file[0] : file;
        if (f && f.filepath && fs.existsSync(f.filepath)) fs.unlinkSync(f.filepath);
      });

      res.status(500).json({ error: err.message });
    }
  });
};

exports.deleteBlogData = async (req, res) => {
  try {
    const { sectionId, blogId } = req.body;

    if (!sectionId || !blogId) {
      return res.status(400).json({
        success: false,
        message: "Both section ID and Blog ID are required",
      });
    }

    // Pull the blog from the array
    const updatedSection = await BlogSection.findByIdAndUpdate(
      sectionId,
      { $pull: { blogs: { _id: blogId } } },
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({
        success: false,
        message: "Blog section not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: updatedSection,
    });
  } catch (error) {
    console.error("Delete Blog Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateBlogData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/blogs");

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({
    multiples: false,
    uploadDir,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const sectionId = Array.isArray(fields.sectionId) ? fields.sectionId[0] : fields.sectionId;
      const blogId = Array.isArray(fields.blogId) ? fields.blogId[0] : fields.blogId;

      if (!sectionId || !blogId)
        return res.status(400).json({ error: "Section ID and Blog ID are required" });

      const section = await BlogSection.findById(sectionId);
      if (!section) return res.status(404).json({ error: "Blog section not found" });

      const blogIndex = section.blogs.findIndex((b) => b._id.toString() === blogId);
      if (blogIndex === -1) return res.status(404).json({ error: "Blog not found in section" });

      const blogToUpdate = section.blogs[blogIndex];

      // Fix: unwrap arrays
      blogToUpdate.title = Array.isArray(fields.title) ? fields.title[0] : fields.title || blogToUpdate.title;
      blogToUpdate.subtitle = Array.isArray(fields.subtitle) ? fields.subtitle[0] : fields.subtitle || blogToUpdate.subtitle;
      blogToUpdate.description = Array.isArray(fields.description) ? fields.description[0] : fields.description || blogToUpdate.description;
      blogToUpdate.date = Array.isArray(fields.date) ? fields.date[0] : fields.date || blogToUpdate.date;

      console.log('above files.image')
      console.log('files', files)
      // Handle image
      if (files.image) {
        console.log('files.image', files.image)
        const file = Array.isArray(files.image) ? files.image[0] : files.image;
        const ext = path.extname(file.originalFilename || file.newFilename);
        const cleanName = `${Date.now()}-${blogToUpdate.title
          .toLowerCase()
          .replace(/\s+/g, "-")}${ext}`;
        const newPath = path.join(uploadDir, cleanName);

        fs.renameSync(file.filepath, newPath);
        blogToUpdate.image = `/uploads/blogs/${cleanName}`;
      }

      await section.save();

      res.json({ message: "Blog updated successfully", data: blogToUpdate });
    } catch (err) {
      console.error("Error updating blog:", err);

      // Cleanup uploaded files if error
      if (files.image) {
        const file = Array.isArray(files.image) ? files.image[0] : files.image;
        if (fs.existsSync(file.filepath)) fs.unlinkSync(file.filepath);
      }

      res.status(500).json({ error: err.message });
    }
  });
};

exports.getContactData = async (req, res) => {
  try {
    const contactData = await Contact.find();
    res.json({ contactData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.postContactForm = (req, res) => {
//   const uploadDir = path.join(__dirname, "../uploads/contact");

//   // Ensure upload folder exists
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }

//   const form = new IncomingForm({
//     multiples: true, // allow multiple files (for social icons)
//     uploadDir,
//     keepExtensions: true,
//   });

//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ error: err.message });

//     try {
//       // About text
//       const aboutText = Array.isArray(fields.aboutText)
//         ? fields.aboutText[0]
//         : fields.aboutText;

//       // Parse JSON strings (frontend must send arrays as JSON.stringify([...]))
//       const quickLinks = fields.quickLinks ? JSON.parse(fields.quickLinks) : [];
//       const workTimes = fields.workTimes ? JSON.parse(fields.workTimes) : [];
//       const contactInfo = fields.contactInfo ? JSON.parse(fields.contactInfo) : {};

//       // Handle social icons with optional file uploads
//       let socialIcons = [];
//       if (fields.socialIcons) {
//         socialIcons = JSON.parse(fields.socialIcons); // [{platform, link}, ...]

//         socialIcons = await Promise.all(
//           socialIcons.map(async (icon, idx) => {
//             let file = files[`socialIcons[${idx}][image]`];
//             if (Array.isArray(file)) file = file[0];

//             let imageUrl = icon.image || ""; // fallback if no new image uploaded

//             if (file) {
//               const ext = path.extname(file.originalFilename || file.newFilename);
//               const cleanName = `${Date.now()}-${icon.platform
//                 .toLowerCase()
//                 .replace(/\s+/g, "-")}${ext}`;
//               const newPath = path.join(uploadDir, cleanName);

//               fs.renameSync(file.filepath, newPath);
//               imageUrl = `/uploads/contact/${cleanName}`;
//             }

//             return {
//               platform: icon.platform,
//               link: icon.link,
//               image: imageUrl,
//             };
//           })
//         );
//       }

//       // Save to DB
//       const contact = new Contact({
//         aboutText,
//         socialIcons,
//         quickLinks,
//         workTimes,
//         contactInfo,
//       });

//       const savedContact = await contact.save();
//       res.status(201).json(savedContact);
//     } catch (err) {
//       console.error("Error saving contact:", err);
//       res.status(500).json({ error: err.message });
//     }
//   });
// };

exports.postContactForm = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/contact");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({ multiples: true, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const contact = await Contact.findById(fields.id);
      if (!contact) return res.status(404).json({ error: "Contact not found" });

      if (fields.socialIcons) {
        const socialIconsData = JSON.parse(fields.socialIcons);
        const socialIcons = await Promise.all(socialIconsData.map(async (icon, idx) => {
          let file = files[`socialIcons[${idx}][image]`];
          if (Array.isArray(file)) file = file[0];

          let imageUrl = icon.image || "";
          if (file) {
            const ext = path.extname(file.originalFilename || file.newFilename);
            const cleanName = `${Date.now()}-${icon.platform.replace(/\s+/g, "-")}${ext}`;
            const newPath = path.join(uploadDir, cleanName);
            fs.renameSync(file.filepath, newPath);
            imageUrl = `/uploads/contact/${cleanName}`;
          }

          return { platform: icon.platform, link: icon.link, image: imageUrl };
        }));
        contact.socialIcons.push(...socialIcons);
      }

      if (fields.quickLinks) {
        const quickLinks = JSON.parse(fields.quickLinks);
        contact.quickLinks.push(...quickLinks);
      }

      if (fields.workTimes) {
        const workTimes = JSON.parse(fields.workTimes);
        contact.workTimes.push(...workTimes);
      }

      const saved = await contact.save();
      res.status(200).json(saved);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
}

exports.deleteContactData = async (req, res) => {
  try {
    const { contactId, type, itemId } = req.body;

    if (!contactId || !type || !itemId) {
      return res.status(400).json({ error: "Missing required fields: contactId, type, or itemId" });
    }

    // Validate the type of item to be deleted
    const validTypes = ["workTime", "quickLink", "socialIcon"];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: "Invalid type specified" });
    }

    // Find the contact document
    const contact = await Contact.findById(contactId);
    if (!contact) {
      return res.status(404).json({ error: "Contact not found" });
    }

    // Filter and remove the item based on its type
    if (type === "workTime") {
      contact.workTimes = contact.workTimes.filter((item) => item._id.toString() !== itemId);
    } else if (type === "quickLink") {
      contact.quickLinks = contact.quickLinks.filter((item) => item._id.toString() !== itemId);
    } else if (type === "socialIcon") {
      contact.socialIcons = contact.socialIcons.filter((item) => item._id.toString() !== itemId);
    }

    // Save the updated document
    await contact.save();

    res.status(200).json({ message: `${type} item deleted successfully` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateContactData = async (req, res) => {
  const uploadDir = path.join(__dirname, "../uploads/contacts");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = new IncomingForm({ multiples: true, uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: err.message });

    try {
      const contactId = fields.id[0];
      const contact = await Contact.findById(contactId);
      if (!contact) return res.status(404).json({ error: "Contact not found" });

      const itemId = fields.itemId ? fields.itemId[0] : null;

      // -------- Contact Info & About Text --------
      if (fields.contactInfo) {
        const contactInfoData = JSON.parse(fields.contactInfo[0])[0];
        contact.contactInfo = {
          storeName: contactInfoData.storeName || "",
          phone: contactInfoData.phone || "",
          email: contactInfoData.email || "",
          address: contactInfoData.address || "",
        };
        // Save aboutText separately
        contact.aboutText = contactInfoData.aboutText || "";
      }

      // -------- Social Icons --------
      if (fields.socialIcons) {
        const socialIconsData = JSON.parse(fields.socialIcons[0])[0];
        let file =
          files.image instanceof Array ? files.image[0] : files.image || null;

        if (file) {
          const ext = path.extname(file.originalFilename || file.newFilename);
          const cleanName = `${Date.now()}-${socialIconsData.platform.replace(/\s+/g, "-")}${ext}`;
          const newPath = path.join(uploadDir, cleanName);
          fs.renameSync(file.filepath, newPath);
          socialIconsData.image = `/uploads/contacts/${cleanName}`;
        } else if (itemId) {
          const existingIcon = contact.socialIcons.find(
            (s) => s._id.toString() === itemId
          );
          if (existingIcon) socialIconsData.image = existingIcon.image;
        }

        if (itemId) {
          const idx = contact.socialIcons.findIndex((s) => s._id.toString() === itemId);
          if (idx !== -1) {
            contact.socialIcons[idx] = {
              ...contact.socialIcons[idx]._doc,
              ...socialIconsData,
            };
          }
        } else {
          contact.socialIcons.push(socialIconsData);
        }
      }

      // -------- Work Times --------
      if (fields.workTimes) {
        const workTimesData = JSON.parse(fields.workTimes[0])[0];
        if (itemId) {
          const idx = contact.workTimes.findIndex((w) => w._id.toString() === itemId);
          if (idx !== -1) {
            contact.workTimes[idx] = { ...contact.workTimes[idx]._doc, ...workTimesData };
          }
        } else {
          contact.workTimes.push(workTimesData);
        }
      }

      // -------- Quick Links --------
      if (fields.quickLinks) {
        const quickLinksData = JSON.parse(fields.quickLinks[0])[0];
        if (itemId) {
          const idx = contact.quickLinks.findIndex((q) => q._id.toString() === itemId);
          if (idx !== -1) {
            contact.quickLinks[idx] = { ...contact.quickLinks[idx]._doc, ...quickLinksData };
          }
        } else {
          contact.quickLinks.push(quickLinksData);
        }
      }

      const saved = await contact.save();
      res.status(200).json(saved);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
};

exports.getFooterData = async (req, res) => {
  try {
    const footerData = await Footer.find();
    res.json({ footerData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postFooterData = async (req, res) => {
  // res.send('post footer works')
    try {
    const { leftText, rightText, links } = req.body;

    // Basic validation
    if (!leftText || !rightText) {
      return res.status(400).json({ message: "LeftText and RightText are required" });
    }

    const footer = new Footer({
      leftText,
      rightText,
      links,
    });

    const savedFooter = await footer.save();
    res.status(201).json(savedFooter);
  } catch (error) {
    console.error("Error saving footer:", error);
    res.status(500).json({ message: "Server Error" });
  }
}

exports.deleteFooterData = async (req, res) => {
  try {
    const { id } = req.body; // we send id from frontend

    if (!id) {
      return res.status(400).json({ success: false, message: "Footer section ID is required" });
    }

    const deletedFooter = await Footer.findByIdAndDelete(id);

    if (!deletedFooter) {
      return res.status(404).json({ success: false, message: "Footer section not found" });
    }

    res.status(200).json({
      success: true,
      message: "Footer Section deleted successfully",
      data: deletedFooter,
    });
  } catch (error) {
    console.error("Delete Footer Section Error:", error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
}

exports.updateFooterData = async (req, res) => {
  try {
    const { id, leftText, rightText, links } = req.body;

    if (!id) return res.status(400).json({ message: "Footer ID is required" });

    const updatedFooter = await Footer.findByIdAndUpdate(
      id,
      { leftText, rightText, links },
      { new: true } // returns the updated document
    );

    if (!updatedFooter)
      return res.status(404).json({ message: "Footer not found" });

    res.json({ message: "Footer updated successfully", data: updatedFooter });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};