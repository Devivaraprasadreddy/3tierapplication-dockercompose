const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/**
 * Signup Route
 * Default role = "user"
 */
router.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    // check if username already exists
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ error: "Username already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    // 👇 add default role
    const user = new User({ username, password: hashed, role: "user" });
    await user.save();

    res.json({ message: "User registered", role: user.role });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * Login Route
 * Returns token + role
 */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: "User not registered" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
