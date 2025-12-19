const mongoose = require("mongoose");
const Medicine = require("./models/Medicine");
require("dotenv").config();

const seedMedicines = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear existing medicines
    await Medicine.deleteMany({});
    console.log("Cleared existing medicines");

    const medicines = [
      // Pain Relief Category
      {
        name: "Aspirin",
        description: "Pain reliever and fever reducer",
        category: "Pain Relief",
        price: 50,
        stock: 100,
        image: "/images/aspirin.png",
        brand: "Bayer",
        dosage: "325mg - Take 1-2 tablets every 4-6 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Ibuprofen",
        description: "Anti-inflammatory pain relief",
        category: "Pain Relief",
        price: 60,
        stock: 80,
        image: "/images/lotion.jpeg",
        brand: "Advil",
        dosage: "200mg - Take 1-2 tablets every 4-6 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Diclofenac",
        description: "Anti-inflammatory pain relief gel",
        category: "Pain Relief",
        price: 75,
        stock: 90,
        image: "/images/lotion.jpeg",
        brand: "Voltaren",
        dosage: "Apply thin layer 3-4 times daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Naproxen",
        description: "Long-lasting pain and inflammation relief",
        category: "Pain Relief",
        price: 85,
        stock: 70,
        image: "/images/aspirin.png",
        brand: "Aleve",
        dosage: "220mg - Take 1 tablet every 8-12 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Acetaminophen",
        description: "Pain reliever and fever reducer",
        category: "Pain Relief",
        price: 45,
        stock: 120,
        image: "/images/paracetamol.png",
        brand: "Tylenol",
        dosage: "500mg - Take 1-2 tablets every 6 hours",
        expiryDate: new Date("2025-12-31"),
      },
      // Cold & Cough Category
      {
        name: "Cough Syrup",
        description: "Relief from cough and throat irritation",
        category: "Cold & Cough",
        price: 80,
        stock: 120,
        image: "/images/lotion.jpeg",
        brand: "Robitussin",
        dosage: "10ml - Take 2-3 times daily as needed",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Dextromethorphan",
        description: "Cough suppressant syrup",
        category: "Cold & Cough",
        price: 65,
        stock: 85,
        image: "/images/lotion.jpeg",
        brand: "Delsym",
        dosage: "15ml - Take every 12 hours as needed",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Throat Lozenges",
        description: "Soothing throat relief",
        category: "Cold & Cough",
        price: 25,
        stock: 200,
        image: "/images/lotion.jpeg",
        brand: "Halls",
        dosage: "Dissolve 1 lozenge every 2 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Expectorant",
        description: "Helps loosen chest congestion",
        category: "Cold & Cough",
        price: 70,
        stock: 95,
        image: "/images/lotion.jpeg",
        brand: "Mucinex",
        dosage: "600mg - Take 1 tablet every 12 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Menthol Drops",
        description: "Cooling throat and nasal relief",
        category: "Cold & Cough",
        price: 30,
        stock: 150,
        image: "/images/lotion.jpeg",
        brand: "Vicks",
        dosage: "1-2 drops every 2 hours as needed",
        expiryDate: new Date("2025-12-31"),
      },
      // Fever Category
      {
        name: "Paracetamol",
        description: "Effective fever and pain relief medicine",
        category: "Fever",
        price: 40,
        stock: 150,
        image: "/images/paracetamol.png",
        brand: "Crocin",
        dosage: "500mg - Take 1 tablet every 6-8 hours",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Ibuprofen Suspension",
        description: "Liquid fever reducer for children",
        category: "Fever",
        price: 55,
        stock: 100,
        image: "/images/lotion.jpeg",
        brand: "Motrin",
        dosage: "5ml - Give every 6-8 hours as needed",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Nimesulide",
        description: "Fast-acting fever and pain relief",
        category: "Fever",
        price: 65,
        stock: 80,
        image: "/images/paracetamol.png",
        brand: "Nimulid",
        dosage: "100mg - Take 1 tablet twice daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Mefenamic Acid",
        description: "Anti-inflammatory fever reducer",
        category: "Fever",
        price: 70,
        stock: 90,
        image: "/images/aspirin.png",
        brand: "Ponstan",
        dosage: "250mg - Take 1 tablet 3 times daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Acetaminophen Syrup",
        description: "Liquid fever reducer",
        category: "Fever",
        price: 50,
        stock: 110,
        image: "/images/lotion.jpeg",
        brand: "Tylenol",
        dosage: "10ml - Take every 4-6 hours as needed",
        expiryDate: new Date("2025-12-31"),
      },
      // Antibiotics Category
      {
        name: "Amoxicillin",
        description: "Antibiotic for bacterial infections",
        category: "Antibiotics",
        price: 120,
        stock: 50,
        image: "/images/amoxicillin.png",
        brand: "Amoxil",
        dosage: "500mg - Take 1 capsule 3 times daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Azithromycin",
        description: "Broad-spectrum antibiotic",
        category: "Antibiotics",
        price: 180,
        stock: 40,
        image: "/images/amoxicillin.png",
        brand: "Zithromax",
        dosage: "500mg - Take 1 tablet daily for 3 days",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Ciprofloxacin",
        description: "Antibiotic for bacterial infections",
        category: "Antibiotics",
        price: 95,
        stock: 65,
        image: "/images/amoxicillin.png",
        brand: "Cipro",
        dosage: "500mg - Take 1 tablet twice daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Cephalexin",
        description: "First-generation cephalosporin antibiotic",
        category: "Antibiotics",
        price: 110,
        stock: 55,
        image: "/images/amoxicillin.png",
        brand: "Keflex",
        dosage: "500mg - Take 1 capsule 4 times daily",
        expiryDate: new Date("2025-12-31"),
      },
      {
        name: "Doxycycline",
        description: "Tetracycline antibiotic",
        category: "Antibiotics",
        price: 140,
        stock: 45,
        image: "/images/amoxicillin.png",
        brand: "Vibramycin",
        dosage: "100mg - Take 1 tablet twice daily",
        expiryDate: new Date("2025-12-31"),
      },
      
    ];

    await Medicine.insertMany(medicines);
    console.log("Medicines seeded successfully!");

    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedMedicines();
