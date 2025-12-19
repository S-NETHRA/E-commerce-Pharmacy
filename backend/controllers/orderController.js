const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Medicine = require("../models/Medicine");

// place order
exports.placeOrder = async (req, res, next) => {
  try {
    const userId = req.user.id; // Get from JWT token

    const cart = await Cart.findOne({ userId }).populate("items.medicineId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Check stock availability for all items
    for (const item of cart.items) {
      if (item.medicineId.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.medicineId.name}. Available: ${item.medicineId.stock}, Requested: ${item.quantity}`,
        });
      }
    }

    let totalAmount = 0;

    // Calculate total and prepare stock updates
    for (const item of cart.items) {
      totalAmount += item.medicineId.price * item.quantity;
      
      // Reduce stock
      await Medicine.findByIdAndUpdate(
        item.medicineId._id,
        { $inc: { stock: -item.quantity } }
      );
    }

    const order = new Order({
      userId,
      items: cart.items,
      totalAmount,
    });

    await order.save();

    // Clear cart after order
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
};

// get user orders
exports.getOrdersByUser = async (req, res, next) => {
  try {
    const userId = req.user.id; // Get from JWT token
    const orders = await Order.find({ userId }).populate(
      "items.medicineId"
    );

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};
