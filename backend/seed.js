const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User"); // Adjust path if your model is in a different place

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const existing = await User.findOne({ username: "admin" });
    if (existing) {
      console.log("⚠️ Admin user already exists");
    } else {
      await User.create({ username: "admin", password: hashedPassword });
      console.log("✅ Admin user created: username=admin, password=admin123");
    }

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

createAdmin();
