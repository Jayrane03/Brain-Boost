const bcrypt = require("bcryptjs");
const Course = require("../models/Course");
const UserModel = require("../models/auth-model");
const Note = require("../models/Note");
const { defaultCourses } = require("./coursesData");
const { seedDemoData } = require("./seedDemoData");
const { seedQuizzes } = require("./seedQuizzes");

async function seedCourses() {
  try {
    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      await Course.insertMany(defaultCourses);
      console.log(`📚 Seeded ${defaultCourses.length} courses into MongoDB`);
    }

    const adminEmail = (process.env.ADMIN_EMAIL || "admin2026@gmail.com").toLowerCase();
    const existingAdmin = await UserModel.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin2026", 10);
      await UserModel.create({
        firstName: "BrainBoost",
        lastName: "Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
        bio: "Platform Administrator",
        skills: ["Management", "JavaScript", "Education"],
        xp: 500,
      });
      console.log(`🛡️ Default admin created (${adminEmail})`);
    }

    const noteCount = await Note.countDocuments();
    if (noteCount === 0) {
      await Note.create([
        {
          title: "JavaScript Promises & Async/Await Cheat Sheet",
          subject: "JavaScript",
          description: "Quick patterns for Promise.all, try/catch async handlers, and avoiding waterfall awaits.",
          content: "# Async/Await Patterns\n\n- Use `Promise.all([a(), b()])` when requests are independent.\n- Always wrap awaited calls in `try { ... } catch (err) { ... }`.",
          tags: ["javascript", "async", "cheatsheet"],
          courseRef: 1,
          author: { username: "BrainBoost Faculty", email: adminEmail },
        },
        {
          title: "Big-O Time Complexity Quick Reference",
          subject: "DSA",
          description: "Common array, hash map, tree, and graph sorting complexities for interview prep.",
          content: "# Big-O Guide\n\n- HashMap lookup: O(1) average\n- Binary Search: O(log n)\n- Merge Sort avg: O(n log n)",
          tags: ["dsa", "algorithms", "interviews"],
          author: { username: "BrainBoost Faculty", email: adminEmail },
        },
      ]);
      console.log("📝 Seeded starter study notes into MongoDB");
    }

    const totalUsers = await UserModel.countDocuments();
    if (totalUsers <= 1) {
      const summary = await seedDemoData(adminEmail);
      console.log("🌱 Seeded admin demo data:", summary);
    }
    await seedQuizzes();
  } catch (err) {
    console.error("⚠️ Error seeding initial data:", err.message);
  }
}

module.exports = { seedCourses, defaultCourses };
