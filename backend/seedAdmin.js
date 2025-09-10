const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

mongoose.connect("mongodb://db:27017/ecommerce");

(async () => {
  try {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // check if admin already exists
    const existingAdmin = await User.findOne({ username: "admin" });
    if (existingAdmin) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    await User.create({
      username: "admin",
      password: hashedPassword,
      role: "admin"
    });

    console.log("✅ Admin created successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
})();
