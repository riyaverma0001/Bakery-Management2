const adminDashboard = require('../model/adminDashboard')
const Admin = require('../model/adminSchema')

const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');

const {ProductSection} = require('../model/productSchema')
const Client = require("../model/clientSchema");
const Chef = require("../model/chefSchema");

exports.getAdminDashboard = (req, res) => {
    res.render('adminDash')
}

exports.getAdminDashboardData = async (req, res) => {
    try {
    const adminDashboardData = await adminDashboard.find();

    const productData = await ProductSection.find().populate("products");
        const productCount = productData.reduce(
          (acc, section) => acc + (section.products?.length || 0),
          0
        );

        const clientData = await Client.find();
    const clientCount = clientData.reduce(
      (acc, section) => acc + (section.clients?.length || 0),
      0
    );

        const chefData = await Chef.find();
    const chefCount = chefData.reduce(
      (acc, section) => acc + (section.chefs?.length || 0),
      0
    );

    res.json({ adminDashboardData, productCount, clientCount, chefCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// exports.getAdminDashboardData = async (req, res) => {
//   try {
//     // Fetch static dashboard config (welcomeMessage, navbarLinks)
//     const adminDashboardData = await adminDashboard.find();

//     // Dynamic counts
//     const productCount = await ProductSection.countDocuments();
//     const clientCount = await Client.countDocuments();
//     const chefCount = await Chef.countDocuments();

//     // Generate dynamic cards
//     const cards = [
//       { title: "Products", value: productCount, icon: "/images/newicons/product.png" },
//       { title: "Clients", value: clientCount, icon: "/images/newicons/client.png" },
//       { title: "Chefs", value: chefCount, icon: "/images/newicons/chef.png" },
//     ];

//     // Merge dynamic cards into your static dashboard
//     const dashboardWithCards = adminDashboardData.map((d) => ({
//       ...d.toObject(),
//       cards, // override static cards
//     }));

//     res.json({ adminDashboardData: dashboardWithCards });
//   } catch (err) {
//     console.error("Dashboard error:", err);   // <-- see actual error in console
//     res.status(500).json({ error: err.message });
//   }
// };


exports.postSignupPage = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  try {
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "Please fill all details" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(409).json({ message: "Admin already registered" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const admin = new Admin({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    res.status(201).json({ message: "Signup successful! Please login." , admin: admin});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};


exports.postLoginPage = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcryptjs.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
      config.jwt_secret_admin,
      { expiresIn: "1h" }
    );

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    res.status(200).json({ message: "Login successful!", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};

exports.postLogout = (req, res) => {
  res.clearCookie("adminToken");
  res.status(200).json({ message: "You have been logged out successfully." });
};
