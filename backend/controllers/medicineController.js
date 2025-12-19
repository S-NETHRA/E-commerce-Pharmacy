const Medicine = require("../models/Medicine");

// add new medicine
exports.addMedicine = async (req, res, next) => {
  try {
    const medicine = new Medicine(req.body);
    await medicine.save();
    res.status(201).json(medicine);
  } catch (error) {
    next(error);
  }
};

// get all medicines
exports.getAllMedicines = async (req, res, next) => {
  try {
    const medicines = await Medicine.find();
    res.status(200).json(medicines);
  } catch (error) {
    next(error);
  }
};

// update medicine by id
exports.updateMedicine = async (req, res, next) => {
  try {
    const updatedMedicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedMedicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.status(200).json(updatedMedicine);
  } catch (error) {
    next(error);
  }
};

// delete medicine by id
exports.deleteMedicine = async (req, res, next) => {
  try {
    const deletedMedicine = await Medicine.findByIdAndDelete(req.params.id);

    if (!deletedMedicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.status(200).json({ message: "Medicine deleted successfully" });
  } catch (error) {
    next(error);
  }
};
