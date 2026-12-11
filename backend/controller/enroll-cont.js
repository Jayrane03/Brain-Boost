const UserModel = require("../models/auth-model");
const CourseModel = require("../models/Course");

exports.enrollInCourse = async (req, res, next) => {
  try {
    const { courseId, courseName, coursePrice, category, phone } = req.body;
    const user = await UserModel.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ status: "Error", message: "User not found" });
    }

    if (phone && !user.phone) {
      user.phone = String(phone).trim();
    }

    const existingCourse = user.courses.find(
      (c) =>
        (courseId && c.courseId === Number(courseId)) ||
        c.courseName.toLowerCase() === String(courseName).toLowerCase()
    );

    if (existingCourse) {
      return res.status(400).json({
        status: "Error",
        message: "You are already enrolled in this course",
      });
    }

    const courseDoc = courseId
      ? await CourseModel.findOne({ courseId: Number(courseId) })
      : await CourseModel.findOne({ title: courseName });

    user.courses.push({
      courseId: courseDoc ? courseDoc.courseId : Number(courseId) || undefined,
      courseName: courseDoc ? courseDoc.title : courseName,
      coursePrice: courseDoc ? courseDoc.price : Number(coursePrice) || 0,
      category: courseDoc ? courseDoc.category : category || "General",
      enrolledAt: new Date(),
      progress: 0,
      completedLessons: [],
    });

    user.xp = (user.xp || 0) + 25;
    await user.save();

    if (courseDoc) {
      await CourseModel.updateOne(
        { _id: courseDoc._id },
        { $inc: { studentsCount: 1 } }
      );
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(200).json({
      status: "OK",
      message: `Enrolled in ${courseDoc ? courseDoc.title : courseName} successfully! (+25 XP)`,
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

exports.toggleLessonProgress = async (req, res, next) => {
  try {
    const { courseId, lessonId } = req.body;
    const user = await UserModel.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ status: "Error", message: "User not found" });
    }

    const enrollment = user.courses.find((c) => c.courseId === Number(courseId));
    if (!enrollment) {
      return res.status(400).json({
        status: "Error",
        message: "Please enroll in this course first to track progress.",
      });
    }

    const courseDoc = await CourseModel.findOne({ courseId: Number(courseId) });
    const totalLessons = courseDoc?.syllabus?.length || 1;

    const idx = enrollment.completedLessons.indexOf(lessonId);
    let xpDelta = 0;
    if (idx === -1) {
      enrollment.completedLessons.push(lessonId);
      xpDelta = 15;
    } else {
      enrollment.completedLessons.splice(idx, 1);
      xpDelta = -15;
    }

    enrollment.progress = Math.min(
      100,
      Math.round((enrollment.completedLessons.length / totalLessons) * 100)
    );
    user.xp = Math.max(0, (user.xp || 0) + xpDelta);
    await user.save();

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(200).json({
      status: "OK",
      enrollment,
      xp: user.xp,
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};
