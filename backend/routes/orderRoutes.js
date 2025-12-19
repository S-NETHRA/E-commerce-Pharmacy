const express = require("express");
const {
  placeOrder,
  getOrdersByUser,
} = require("../controllers/orderController");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

router.post("/place", authenticateToken, placeOrder);
router.get("/history", authenticateToken, getOrdersByUser);
router.get("/:orderId", authenticateToken, async (req, res, next) => {
  try {
    const Order = require("../models/Order");
    const order = await Order.findOne({
      _id: req.params.orderId,
      userId: req.user.id
    }).populate("items.medicineId");
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
