const mongoose = require("mongoose");

const enrolledCourseSchema = new mongoose.Schema({
  courseId: { type: Number },
  courseName: { type: String, required: true },
  coursePrice: { type: Number, required: true },
  category: { type: String, default: "General" },
  enrolledAt: { type: Date, default: Date.now },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  completedLessons: { type: [String], default: [] },
});

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: {
      type: String,
      required: function () {
        return this.isNew;
      },
    },
    role: { type: String, enum: ["student", "instructor", "admin"], default: "student" },
    isBlocked: { type: Boolean, default: false },
    phone: { type: String, default: "" },
    bio: { type: String, default: "" },
    profilePhoto: { type: String, default: "" },
    skills: [{ type: String }],
    gender: { type: String, default: "" },
    courses: { type: [enrolledCourseSchema], default: [] },
    xp: { type: Number, default: 50 },
    streak: { type: Number, default: 1 },
    lastLogin: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Students", userSchema);
