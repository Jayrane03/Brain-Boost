require("../utils/nodeCompat");
const UserModel = require("../models/auth-model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const getSecretKey = () => process.env.SECRET_KEY || "secret23";

const signUserToken = (user) =>
  jwt.sign(
    {
      userId: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
    getSecretKey(),
    { expiresIn: "7d" }
  );

exports.registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ status: "Error", message: "All fields are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await UserModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ status: "Error", message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserModel.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
      xp: 50,
      streak: 1,
    });

    const token = signUserToken(newUser);
    res.status(201).json({
      status: "OK",
      message: "User registered successfully",
      user: {
        userId: newUser._id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role,
        xp: newUser.xp,
        streak: newUser.streak,
      },
      token,
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(500).json({ status: "Error", message: "Internal Server Error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: "Error", message: "Email and password are required." });
    }

    const user = await UserModel.findOne({ email: email.trim().toLowerCase() });
    if (!user) return res.status(400).json({ status: "Error", message: "User not found" });
    if (user.role === "admin") {
      return res.status(403).json({
        status: "Error",
        message: "Admin accounts must sign in via the Admin Login portal.",
      });
    }
    if (user.isBlocked) {
      return res.status(403).json({ status: "Error", message: "Your account has been suspended." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(400).json({ status: "Error", message: "Invalid password" });

    const now = new Date();
    const last = user.lastLogin ? new Date(user.lastLogin) : null;
    if (last) {
      const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        user.streak = (user.streak || 1) + 1;
        user.xp = (user.xp || 0) + 10;
      } else if (diffDays > 1) {
        user.streak = 1;
      }
    }
    user.lastLogin = now;
    await user.save();

    res.json({
      status: "OK",
      user: {
        userId: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        xp: user.xp,
        streak: user.streak,
        isFirstTime: !user.phone && (!user.skills || user.skills.length === 0),
      },
      token: signUserToken(user),
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ status: "Error", message: "Internal Server Error" });
  }
};

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: "Error", message: "Admin email and password are required." });
    }

    const user = await UserModel.findOne({ email: email.trim().toLowerCase() });
    if (!user || user.role !== "admin") {
      return res.status(403).json({ status: "Error", message: "Invalid admin credentials or unauthorized role." });
    }
    if (user.isBlocked) {
      return res.status(403).json({ status: "Error", message: "Admin account is disabled." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ status: "Error", message: "Invalid admin password." });
    }

    user.lastLogin = new Date();
    await user.save();

    res.status(200).json({
      status: "OK",
      user: {
        userId: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      token: signUserToken(user),
    });
  } catch (error) {
    console.error("❌ Admin login error:", error);
    res.status(500).json({ status: "Error", message: "Internal Server Error" });
  }
};

exports.getHome = async (req, res) => {
  try {
    const userData = await UserModel.findOne({ email: req.user.email }).select("-password");
    if (!userData) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ status: "OK", user: userData });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
