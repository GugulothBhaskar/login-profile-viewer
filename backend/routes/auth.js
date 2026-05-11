const express = require("express");
const { generateToken, verifyToken } = require("../middleware/auth");
const users = require("../users");

const router = express.Router();

// Login API
router.post("/login", (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required."
      });
    }

    // Find user in in-memory array
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password."
      });
    }

    // Generate JWT token
    const token = generateToken(user.id, user.username);

    // Return success response with token and user data
    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred during login.",
      error: error.message
    });
  }
});

// Get Profile API (Protected)
router.get("/profile", verifyToken, (req, res) => {
  try {
    // Find user by userId from token
    const user = users.find((u) => u.id === req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile retrieved successfully.",
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching profile.",
      error: error.message
    });
  }
});

module.exports = router;
