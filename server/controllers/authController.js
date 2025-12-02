import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { fullName, email, password, role, shopCode } = req.body;

    let finalShopCode = shopCode;

    // Generate shop code for Owner
    if (role === "owner") {
      finalShopCode = "SHOP-" + Math.floor(100000 + Math.random() * 900000);
    }

    // Validate shop code for Sub User
    if (role === "sub-user") {
      const owner = await User.findOne({ shopCode });
      if (!owner) {
        return res.status(400).json({ message: "Invalid Shop Code" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role,
      shopCode: finalShopCode,
    });

    return res.json({
      message: "Signup Successful",
      shopCode: finalShopCode,
      userId: newUser._id,
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { id: user._id, role: user.role, shopCode: user.shopCode },
      process.env.JWT_SECRET
    );

    res.json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        shopCode: user.shopCode,
      }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getMe = async (req, res) => {
  try {
    const user = req.user;

    res.json({
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      shopCode: user.shopCode,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
