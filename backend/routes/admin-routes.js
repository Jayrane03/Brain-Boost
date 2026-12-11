const express = require("express");
const UserModel = require("../models/auth-model");
const CourseModel = require("../models/Course");
const RoomModel = require("../models/Room");
const NoteModel = require("../models/Note");
const ContactMessage = require("../models/ContactMessage");
const { authenticateToken, requireAdmin } = require("../middleware/auth");
const { seedDemoData } = require("../utils/seedDemoData");

module.exports = (io) => {
  const router = express.Router();
  router.use("/api/admin", authenticateToken, requireAdmin);

  router.get("/api/admin/overview", async (req, res, next) => {
    try {
      const [usersCount, coursesCount, roomsCount, notesCount, contactsCount, users] =
        await Promise.all([
          UserModel.countDocuments(),
          CourseModel.countDocuments(),
          RoomModel.countDocuments({ isActive: true }),
          NoteModel.countDocuments(),
          ContactMessage.countDocuments(),
          UserModel.find().select("courses xp"),
        ]);
      const totalEnrollments = users.reduce((sum, u) => sum + (u.courses?.length || 0), 0);
      const totalRevenue = users.reduce(
        (sum, u) => sum + (u.courses || []).reduce((cs, c) => cs + (c.coursePrice || 0), 0),
        0
      );
      res.status(200).json({ usersCount, coursesCount, roomsCount, notesCount, contactsCount, totalEnrollments, totalRevenue });
    } catch (err) {
      next(err);
    }
  });

  // Trigger admin demo data seeding on demand (idempotent)
  router.post("/api/admin/seed", async (req, res, next) => {
    try {
      const summary = await seedDemoData(req.user.email);
      res.status(200).json({ status: "OK", message: "Demo seed data applied successfully", summary });
    } catch (err) {
      next(err);
    }
  });

  router.get("/api/admin/users", async (req, res, next) => {
    try {
      const users = await UserModel.find().select("-password").sort({ createdAt: -1 });
      res.status(200).json(users);
    } catch (err) {
      next(err);
    }
  });

  router.put("/api/admin/users/:id", async (req, res, next) => {
    try {
      const { role, isBlocked } = req.body;
      const update = {};
      if (role && ["student", "instructor", "admin"].includes(role)) update.role = role;
      if (typeof isBlocked === "boolean") update.isBlocked = isBlocked;

      const updated = await UserModel.findByIdAndUpdate(req.params.id, { $set: update }, { new: true }).select("-password");
      if (!updated) return res.status(404).json({ message: "User not found" });
      res.status(200).json({ status: "OK", user: updated });
    } catch (err) {
      next(err);
    }
  });

  router.delete("/api/admin/users/:id", async (req, res, next) => {
    try {
      if (req.params.id === String(req.user.userId)) {
        return res.status(400).json({ message: "Cannot delete your own admin account." });
      }
      await UserModel.findByIdAndDelete(req.params.id);
      res.status(200).json({ status: "OK", message: "User removed" });
    } catch (err) {
      next(err);
    }
  });

  router.get("/api/admin/rooms", async (req, res, next) => {
    try {
      const rooms = await RoomModel.find()
        .select("roomId name topic language isPublic host participants users messages lastActivity createdAt")
        .sort({ lastActivity: -1 });
      res.status(200).json(
        rooms.map((r) => ({
          _id: r._id,
          roomId: r.roomId,
          name: r.name,
          topic: r.topic,
          language: r.language,
          isPublic: r.isPublic,
          host: r.host,
          participantCount: r.participants?.length || r.users?.length || 0,
          messageCount: r.messages?.length || 0,
          lastActivity: r.lastActivity || r.createdAt,
        }))
      );
    } catch (err) {
      next(err);
    }
  });

  router.delete("/api/admin/rooms/:roomId", async (req, res, next) => {
    try {
      await RoomModel.deleteOne({ roomId: req.params.roomId });
      io.to(req.params.roomId).emit("roomClosed", { roomId: req.params.roomId, message: "Room closed by admin." });
      res.status(200).json({ status: "OK", message: "Room deleted" });
    } catch (err) {
      next(err);
    }
  });

  router.post("/api/admin/courses", async (req, res, next) => {
    try {
      const { title, category, level, duration, instructor, price, description, image } = req.body;
      if (!title || !description || price === undefined) {
        return res.status(400).json({ message: "Title, description, and price are required." });
      }
      const last = await CourseModel.findOne().sort({ courseId: -1 });
      const course = await CourseModel.create({
        courseId: (last?.courseId || 0) + 1,
        title: title.trim(),
        category: category || "Web Development",
        level: level || "Beginner",
        duration: duration || "6 Weeks",
        instructor: instructor || "BrainBoost Faculty",
        price: Number(price),
        description: description.trim(),
        image: image || "/Images/Course_Images/boot.png",
        syllabus: [],
      });
      res.status(201).json({ status: "OK", course });
    } catch (err) {
      next(err);
    }
  });

  router.delete("/api/admin/courses/:courseId", async (req, res, next) => {
    try {
      await CourseModel.deleteOne({ courseId: Number(req.params.courseId) });
      res.status(200).json({ status: "OK", message: "Course deleted" });
    } catch (err) {
      next(err);
    }
  });

  router.get("/api/admin/contacts", async (req, res, next) => {
    try {
      const messages = await ContactMessage.find().sort({ createdAt: -1 });
      res.status(200).json(messages);
    } catch (err) {
      next(err);
    }
  });

  router.put("/api/admin/contacts/:id", async (req, res, next) => {
    try {
      const updated = await ContactMessage.findByIdAndUpdate(
        req.params.id,
        { $set: { status: req.body.status || "reviewed" } },
        { new: true }
      );
      res.status(200).json({ status: "OK", message: updated });
    } catch (err) {
      next(err);
    }
  });

  return router;
};
