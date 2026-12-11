const express = require("express");
const router = express.Router();
const profileController = require("../controller/profile-cont");
const enrollController = require("../controller/enroll-cont");
const authenticateToken = require("../middleware/auth");
const { photoUpload } = require("../utils/upload");

router.get("/profile", authenticateToken, profileController.getProfile);
router.post(
  "/profile",
  authenticateToken,
  photoUpload.single("profilePhoto"),
  profileController.createProfile
);
router.put(
  "/edit-profile",
  authenticateToken,
  photoUpload.single("profilePhoto"),
  profileController.updateProfile
);

router.post("/contact-form", authenticateToken, profileController.contactForm);

router.post("/get-enroll", authenticateToken, enrollController.enrollInCourse);
router.post(
  "/api/courses/progress",
  authenticateToken,
  enrollController.toggleLessonProgress
);

module.exports = router;
