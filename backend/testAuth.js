const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");

async function testAuth() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Check if test user exists
    const testEmail = "test@example.com";
    let user = await User.findOne({ email: testEmail });

    if (!user) {
      console.log("Creating test user...");
      user = new User({
        name: "Test User",
        email: testEmail,
        password: "123456",
        role: "user"
      });
      await user.save();
      console.log("Test user created successfully!");
      console.log("Email:", testEmail);
      console.log("Password: 123456");
    } else {
      console.log("Test user already exists");
      console.log("Email:", testEmail);
      console.log("Password: 123456");
    }

    // Test password comparison
    const isMatch = await user.comparePassword("123456");
    console.log("Password match test:", isMatch ? "✓ PASSED" : "✗ FAILED");

    // List all users
    const allUsers = await User.find({}).select("name email role");
    console.log("\nAll users in database:");
    console.log(allUsers);

    mongoose.disconnect();
  } catch (error) {
    console.error("Error:", error.message);
    mongoose.disconnect();
  }
}

testAuth();
