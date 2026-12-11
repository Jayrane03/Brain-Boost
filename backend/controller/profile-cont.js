const UserModel = require("../models/auth-model");
const ContactMessage = require("../models/ContactMessage");
const bcrypt = require("bcryptjs");

const parseSkills = (skills) => {
  if (!skills) return [];
  if (Array.isArray(skills)) {
    return skills.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof skills === "string") {
    const trimmed = skills.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed)
          ? parsed.map((s) => String(s).trim()).filter(Boolean)
          : [];
      } catch {
        return [];
      }
    }
    return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ status: "Error", message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

exports.createProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, skills, gender, bio } = req.body;
    const profilePhotoPath = req.file ? `uploads/${req.file.filename}` : null;

    const existingUser =
      (await UserModel.findById(req.user.userId)) ||
      (email ? await UserModel.findOne({ email: email.trim().toLowerCase() }) : null);

    if (!existingUser) {
      return res.status(404).json({ status: "FAILED", message: "User not found" });
    }

    if (firstName !== undefined) existingUser.firstName = firstName.trim();
    if (lastName !== undefined) existingUser.lastName = lastName.trim();
    if (phone !== undefined) existingUser.phone = phone.trim();
    if (gender !== undefined) existingUser.gender = gender;
    if (bio !== undefined) existingUser.bio = bio.trim();
    if (skills !== undefined) existingUser.skills = parseSkills(skills);
    if (profilePhotoPath) existingUser.profilePhoto = profilePhotoPath;

    const updatedUser = await existingUser.save();
    const safeUser = updatedUser.toObject();
    delete safeUser.password;

    res.status(200).json({
      status: "OK",
      message: "Profile updated successfully",
      data: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, gender, phone, skills, password, bio } = req.body;
    const existingUser = await UserModel.findById(req.user.userId);

    if (!existingUser) {
      return res.status(404).json({ status: "Error", message: "User not found" });
    }

    if (firstName !== undefined) existingUser.firstName = firstName.trim();
    if (lastName !== undefined) existingUser.lastName = lastName.trim();
    if (phone !== undefined) existingUser.phone = phone.trim();
    if (gender !== undefined) existingUser.gender = gender;
    if (bio !== undefined) existingUser.bio = bio.trim();
    if (skills !== undefined) existingUser.skills = parseSkills(skills);
    if (req.file) existingUser.profilePhoto = `uploads/${req.file.filename}`;
    if (password && password.trim().length >= 6) {
      existingUser.password = await bcrypt.hash(password.trim(), 10);
    }

    const updatedUser = await existingUser.save();
    const safeUser = updatedUser.toObject();
    delete safeUser.password;

    res.status(200).json({
      status: "OK",
      message: "Profile updated successfully",
      updatedUser: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

exports.contactForm = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        status: "Error",
        message: "Name, email, and message are required.",
      });
    }

    const savedMessage = await ContactMessage.create({
      userId: req.user?.userId || null,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject ? subject.trim() : "General Inquiry",
      message: message.trim(),
    });

    res.status(201).json({
      status: "OK",
      message: "Message sent successfully! Our advisors will respond soon.",
      data: savedMessage,
    });
  } catch (error) {
    next(error);
  }
};
