const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");
const UserModel = require("../models/auth-model");
const authenticateToken = require("../middleware/auth");

// Get quiz for a course (without revealing correctIndex upfront)
router.get("/api/quizzes/:courseId", authenticateToken, async (req, res, next) => {
  try {
    const quiz = await Quiz.findOne({ courseId: Number(req.params.courseId) });
    if (!quiz) return res.status(404).json({ message: "Quiz not available for this course yet." });

    res.status(200).json({
      courseId: quiz.courseId,
      title: quiz.title,
      passingPercent: quiz.passingPercent,
      questions: quiz.questions.map((q, idx) => ({
        index: idx,
        prompt: q.prompt,
        options: q.options,
      })),
    });
  } catch (err) {
    next(err);
  }
});

// Grade quiz submission, update user XP & course progress if passed
router.post("/api/quizzes/:courseId/submit", authenticateToken, async (req, res, next) => {
  try {
    const courseId = Number(req.params.courseId);
    const { answers } = req.body; // array of selected option indices
    const quiz = await Quiz.findOne({ courseId });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    if (!Array.isArray(answers) || answers.length !== quiz.questions.length) {
      return res.status(400).json({ message: "Please answer every question before submitting." });
    }

    let correctCount = 0;
    const review = quiz.questions.map((q, i) => {
      const selected = Number(answers[i]);
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) correctCount++;
      return {
        prompt: q.prompt,
        selected,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const percent = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = percent >= (quiz.passingPercent || 60);

    let xpAwarded = 0;
    const user = await UserModel.findById(req.user.userId);
    if (user && passed) {
      xpAwarded = 30;
      user.xp = (user.xp || 0) + xpAwarded;
      await user.save();
    }

    res.status(200).json({
      score: correctCount,
      total: quiz.questions.length,
      percent,
      passed,
      xpAwarded,
      totalXp: user?.xp || 0,
      review,
    });
  } catch (err) {
    next(err);
  }
});

// Live XP & Streak Leaderboard
router.get("/api/leaderboard", authenticateToken, async (req, res, next) => {
  try {
    const learners = await UserModel.find({ role: { $ne: "admin" }, isBlocked: { $ne: true } })
      .select("firstName lastName email role xp streak courses skills profilePhoto")
      .sort({ xp: -1, streak: -1 })
      .limit(30);

    const ranked = learners.map((u, idx) => ({
      rank: idx + 1,
      userId: u._id,
      name: `${u.firstName} ${u.lastName}`.trim(),
      email: u.email,
      role: u.role,
      xp: u.xp || 0,
      streak: u.streak || 1,
      coursesCount: u.courses?.length || 0,
      avgProgress:
        u.courses?.length > 0
          ? Math.round(u.courses.reduce((s, c) => s + (c.progress || 0), 0) / u.courses.length)
          : 0,
      skills: (u.skills || []).slice(0, 4),
      profilePhoto: u.profilePhoto || "",
    }));

    res.status(200).json(ranked);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
