const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  sectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ProductSection", // reference to the section
    required: true,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId, 
    required: true, // this is the _id of the embedded product inside ProductSection
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  },
});

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    items: [cartItemSchema],
    totalAmount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["active", "ordered"],
      default: "active",
    },
  },
);

const Cart = mongoose.model("Cart", cartSchema);

module.exports = Cart;
