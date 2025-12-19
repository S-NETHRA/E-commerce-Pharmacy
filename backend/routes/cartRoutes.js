const express = require("express");
const {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItem,
} = require("../controllers/cartController");
const { authenticateToken } = require("../middleware/auth");
const { cartValidation } = require("../middleware/validation");

const router = express.Router();

router.post("/add", authenticateToken, cartValidation, addToCart);
router.get("/", authenticateToken, getCart);
router.put("/update/:medicineId", authenticateToken, updateCartItem);
router.delete("/remove/:medicineId", authenticateToken, removeFromCart);
router.delete("/clear", authenticateToken, (req, res, next) => {
  // Clear cart endpoint
  const Cart = require("../models/Cart");
  Cart.findOneAndUpdate(
    { userId: req.user.id },
    { $set: { items: [] } },
    { new: true }
  )
    .then(cart => res.json(cart))
    .catch(next);
});

module.exports = router;
