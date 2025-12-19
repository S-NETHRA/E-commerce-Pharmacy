const Cart = require("../models/Cart");

// add medicine to cart
exports.addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id; // Get from JWT token
    const { medicineId, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ medicineId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.medicineId.toString() === medicineId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ medicineId, quantity });
      }
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// get user cart
exports.getCart = async (req, res, next) => {
  try {
    const userId = req.user.id; // Get from JWT token
    const cart = await Cart.findOne({ userId }).populate(
      "items.medicineId"
    );

    if (!cart) {
      return res.status(404).json({ message: "Cart is empty" });
    }

    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// remove item from cart
exports.removeFromCart = async (req, res, next) => {
  try {
    const userId = req.user.id; // Get from JWT token
    const { medicineId } = req.params; // Get from URL parameter

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.medicineId.toString() !== medicineId
    );

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// update cart item quantity
exports.updateCartItem = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { medicineId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.medicineId.toString() === medicineId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};
