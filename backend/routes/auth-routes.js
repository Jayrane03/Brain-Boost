const express = require("express");
const router = express.Router();
const authController = require("../controller/auth-cont");
const authenticateToken = require("../middleware/auth");

router.post("/api/register", authController.registerUser);
router.post("/api/auth/register", authController.registerUser);
router.post("/", authController.loginUser);
router.post("/api/auth/login", authController.loginUser);
router.post("/api/admin/login", authController.loginAdmin);
router.get("/api/home", authenticateToken, authController.getHome);

module.exports = router;
