// cartController.js
const Cart = require("../model/cartSchema");
const mongoose = require("mongoose");
const {ProductSection} = require('../model/productSchema')

// exports.getCartPage = async (req, res) => {
//   try {
//     const userId = req.params.userId;
//     console.log("user id in get cart:", userId);

//     if (!userId) {
//       return res.status(400).json({ message: "User ID is required" });
//     }

//     const cartData = await Cart.findOne({ userId })
//       .populate("items.productId") // optional: get product details
//       .populate("userId");

//     if (!cartData) {
//       return res.status(404).json({ message: "Cart not found" });
//     }

//     res.json({ cartData });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

exports.getCartPage = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) return res.status(400).json({ message: "User ID is required" });

    const cartData = await Cart.findOne({ userId, status: "active" }).lean();

    if (!cartData) return res.status(404).json({ message: "Cart not found" });

    // Populate product details from section
    const populatedItems = await Promise.all(
      cartData.items.map(async (item) => {
        const section = await ProductSection.findById(item.sectionId).lean();
        const product = section?.products.find(
          (p) => p._id.toString() === item.productId.toString()
        );
        return {
          ...item,
          product, // ✅ keep actual product object here
        };
      })
    );

    res.json({ cartData: { ...cartData, items: populatedItems } });
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ error: err.message });
  }
};


// exports.addToCart = async (req, res) => {
//   const { userId } = req.params;
//   const { productId, quantity, price } = req.body;

//   try {
//     let cart = await Cart.findOne({ userId, status: "active" });

//     if (!cart) {
//       // Create a new cart
//       cart = new Cart({
//         userId,
//         items: [{ productId, quantity, price }],
//         totalAmount: quantity * price,
//         status: "active",
//       });
//     } else {
//       // Check if product already exists in cart
//       const existingItemIndex = cart.items.findIndex(
//         (item) => item.productId.toString() === productId
//       );

//       if (existingItemIndex > -1) {
//         // If product exists => update quantity..
//         cart.items[existingItemIndex].quantity += quantity;
//       } else {
//         // Else push new product
//         cart.items.push({ productId, quantity, price });
//       }

//       // Recalculate total amount
//       cart.totalAmount = cart.items.reduce(
//         (sum, item) => sum + item.quantity * item.price,
//         0
//       );
//     }

//     await cart.save();

//     res.status(200).json({
//       success: true,
//       message: "Product added to cart successfully",
//       cart,
//     });
//   } catch (error) {
//     console.error("Error in addToCart:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while adding to cart",
//     });
//   }
// };

exports.addToCart = async (req, res) => {
  const { userId } = req.params;
  const { sectionId, productId, quantity } = req.body;

  try {
    if (!mongoose.Types.ObjectId.isValid(sectionId) || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ success: false, message: "Invalid sectionId or productId" });
    }

    const section = await ProductSection.findById(sectionId);
    if (!section) return res.status(404).json({ success: false, message: "Product section not found" });

    const product = section.products.id(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found in section" });

    const price = product.price;

    let cart = await Cart.findOne({ userId, status: "active" });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ sectionId, productId, quantity, price }],
        totalAmount: quantity * price,
        status: "active",
      });
    } else {
      const existingIndex = cart.items.findIndex(
        (item) =>
          item.productId.toString() === productId &&
          item.sectionId.toString() === sectionId
      );

      if (existingIndex > -1) {
        cart.items[existingIndex].quantity += quantity;
      } else {
        cart.items.push({ sectionId, productId, quantity, price });
      }

      cart.totalAmount = cart.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    }

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart,
    });
  } catch (error) {
    console.error("Error in addToCart:", error);
    res.status(500).json({ success: false, message: "Server error while adding to cart" });
  }
};

exports.deleteFromCart = async (req, res) => {
  // res.send('delete from cart works')
  const { userId, productId } = req.params;

  try {
    const cart = await Cart.findOne({ userId, status: "active" });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Item removed from cart",
      cart,
    });
  } catch (error) {
    console.error("Error removing cart item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    // Find the user's cart
    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Find the product inside items
    const itemIndex = cart.items.findIndex(
      (item) => item.productId._id.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    // Update quantity
    cart.items[itemIndex].quantity = quantity;

    // Recalculate total
    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await cart.save();

    res.status(200).json({
      message: "Cart updated successfully",
      cart,
    });
  } catch (err) {
    console.error("Update cart error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};