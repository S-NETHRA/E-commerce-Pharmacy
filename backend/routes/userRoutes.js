const express = require("express");
const {
  registerUser,
  loginUser,
  getAllUsers,
} = require("../controllers/userController");
const {
  registerValidation,
  loginValidation,
  handleValidationErrors,
} = require("../middleware/validation");
const { authenticateToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/register", ...registerValidation, handleValidationErrors, registerUser);
router.post("/login", ...loginValidation, handleValidationErrors, loginUser);

// admin only - get all users
router.get("/all", authenticateToken, isAdmin, getAllUsers);

module.exports = router;
