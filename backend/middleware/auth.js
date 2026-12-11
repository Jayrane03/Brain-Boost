require("../utils/nodeCompat");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const jwt = require("jsonwebtoken");
const UserModel = require("../models/auth-model");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

  if (!token) {
    return res.status(401).json({
      status: "Error",
      message: "Access Denied. No token provided.",
    });
  }

  try {
    const verified = jwt.verify(token, process.env.SECRET_KEY || "secret23");
    req.user = verified;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        status: "Error",
        message: "Token expired. Please log in again.",
      });
    }
    return res.status(401).json({ status: "Error", message: "Invalid Token" });
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ status: "Error", message: "Unauthorized" });
    }
    const user = await UserModel.findById(req.user.userId).select("role isBlocked");
    if (!user || user.isBlocked) {
      return res.status(403).json({ status: "Error", message: "Account disabled or not found" });
    }
    if (user.role !== "admin") {
      return res.status(403).json({ status: "Error", message: "Admin access required" });
    }
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = authenticateToken;
module.exports.authenticateToken = authenticateToken;
module.exports.requireAdmin = requireAdmin;
