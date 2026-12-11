const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// Get all courses with optional filtering
router.get("/api/courses", async (req, res) => {
  try {
    const { category, level, search } = req.query;
    const query = {};

    if (category && category !== "All") {
      query.category = category;
    }
    if (level && level !== "All") {
      query.level = level;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [{ title: regex }, { description: regex }, { category: regex }];
    }

    const courses = await Course.find(query).sort({ courseId: 1 });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ message: "Failed to fetch courses" });
  }
});

// Get single course by courseId
router.get("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findOne({ courseId: Number(req.params.id) });
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ message: "Failed to fetch course" });
  }
});

module.exports = router;
