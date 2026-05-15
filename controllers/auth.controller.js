const User = require("../models/user.model");

exports.registeruser = async (req, res) => {
  try {
    const {name,email,password}= req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.create({name,email,password});

    res.status(201).json({
      message: "Registered successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

exports.loginuser = async (req, res) => {
  try {
    const {name,email,password} = req.body;

    const existinguser = await User.findOne({ email });

    if (!existinguser) {
      return res.status(400).json({ message: "Invalid email" });
    }

     res.status(200).json({
      message: "Login successful",
      user: existinguser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};