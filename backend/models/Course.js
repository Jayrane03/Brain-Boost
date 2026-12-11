const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    lessonId: { type: String, required: true },
    title: { type: String, required: true },
    duration: { type: String, default: "15 min" },
    content: { type: String, required: true },
    language: { type: String, default: "javascript" },
    codeStarter: { type: String, default: "" },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    courseId: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    duration: { type: String, default: "6 Weeks" },
    instructor: { type: String, default: "BrainBoost Faculty" },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 4.8 },
    studentsCount: { type: Number, default: 120 },
    syllabus: { type: [lessonSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
