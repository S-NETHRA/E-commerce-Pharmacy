const express = require("express");
const {
  addMedicine,
  getAllMedicines,
  updateMedicine,
  deleteMedicine,
} = require("../controllers/medicineController");
const { authenticateToken, isAdmin } = require("../middleware/auth");
const { medicineValidation } = require("../middleware/validation");

const router = express.Router();

// create - admin only
router.post("/add", authenticateToken, isAdmin, medicineValidation, addMedicine);

// read - public access
router.get("/all", getAllMedicines);

// update - admin only
router.put("/update/:id", authenticateToken, isAdmin, updateMedicine);

// delete - admin only
router.delete("/delete/:id", authenticateToken, isAdmin, deleteMedicine);

module.exports = router;
