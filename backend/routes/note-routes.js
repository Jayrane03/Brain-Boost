const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const authenticateToken = require("../middleware/auth");
const { fileUpload } = require("../utils/upload");

// List shared study notes & resources
router.get("/api/notes", authenticateToken, async (req, res, next) => {
  try {
    const { subject, search, mine, bookmarked } = req.query;
    const filter = {};

    if (subject && subject !== "All") {
      filter.subject = subject;
    }
    if (mine === "true") {
      filter["author.email"] = req.user.email;
    }
    if (bookmarked === "true") {
      filter.bookmarks = req.user.email;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
        { title: regex },
        { description: regex },
        { content: regex },
        { subject: regex },
        { tags: regex },
      ];
    }

    const notes = await Note.find(filter).sort({ createdAt: -1 }).limit(80);
    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
});

// Create / share a study note (with optional file attachment)
router.post(
  "/api/notes",
  authenticateToken,
  fileUpload.single("file"),
  async (req, res, next) => {
    try {
      const { title, subject, description, content, tags, courseRef, roomRef } = req.body;
      if (!title || !title.trim()) {
        return res.status(400).json({ status: "Error", message: "Note title is required." });
      }

      let fileUrl = null;
      let fileType = null;
      let fileName = null;
      if (req.file) {
        fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        fileType = req.file.mimetype;
        fileName = req.file.originalname;
      }

      const parsedTags = Array.isArray(tags)
        ? tags
        : typeof tags === "string"
        ? tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [];

      const username =
        `${req.user.firstName || ""} ${req.user.lastName || ""}`.trim() || req.user.email;

      const note = await Note.create({
        title: title.trim(),
        subject: (subject && subject.trim()) || "General",
        description: (description && description.trim()) || "",
        content: content || "",
        fileUrl,
        fileType,
        fileName,
        tags: parsedTags,
        courseRef: courseRef ? Number(courseRef) : null,
        roomRef: roomRef || null,
        author: {
          userId: String(req.user.userId || ""),
          username,
          email: req.user.email,
        },
      });

      res.status(201).json({ status: "OK", note });
    } catch (error) {
      next(error);
    }
  }
);

// Toggle like
router.post("/api/notes/:id/like", authenticateToken, async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    const idx = note.likes.indexOf(req.user.email);
    if (idx === -1) note.likes.push(req.user.email);
    else note.likes.splice(idx, 1);

    await note.save();
    res.status(200).json({ status: "OK", likes: note.likes });
  } catch (error) {
    next(error);
  }
});

// Toggle bookmark
router.post("/api/notes/:id/bookmark", authenticateToken, async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    const idx = note.bookmarks.indexOf(req.user.email);
    if (idx === -1) note.bookmarks.push(req.user.email);
    else note.bookmarks.splice(idx, 1);

    await note.save();
    res.status(200).json({ status: "OK", bookmarks: note.bookmarks });
  } catch (error) {
    next(error);
  }
});

// Delete note (author or admin)
router.delete("/api/notes/:id", authenticateToken, async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    if (note.author?.email !== req.user.email && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this note" });
    }

    await Note.deleteOne({ _id: req.params.id });
    res.status(200).json({ status: "OK", message: "Note deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
