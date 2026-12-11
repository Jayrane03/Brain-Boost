const bcrypt = require("bcryptjs");
const UserModel = require("../models/auth-model");
const RoomModel = require("../models/Room");
const NoteModel = require("../models/Note");
const ContactMessage = require("../models/ContactMessage");

async function seedDemoData(adminEmail = "admin2026@gmail.com") {
  let usersAdded = 0;
  let roomsAdded = 0;
  let notesAdded = 0;
  let contactsAdded = 0;

  const demoPass = await bcrypt.hash("User@123", 10);
  const demoUsers = [
    {
      firstName: "Aarav", lastName: "Patel", email: "aarav@brainboost.edu", role: "student",
      phone: "9876543210", bio: "Full-stack learner practicing React & Node.js",
      skills: ["JavaScript", "React", "MongoDB"], gender: "Male", xp: 240, streak: 5,
      courses: [
        { courseId: 1, courseName: "Javascript Course", coursePrice: 45000, category: "Web Development", progress: 67, completedLessons: ["js-1", "js-2"] },
        { courseId: 2, courseName: "ReactJs Course", coursePrice: 40000, category: "Web Development", progress: 33, completedLessons: ["react-1"] },
      ],
    },
    {
      firstName: "Priya", lastName: "Sharma", email: "priya@brainboost.edu", role: "instructor",
      phone: "9823456789", bio: "Frontend mentor & UI/UX advisor",
      skills: ["React", "TypeScript", "Figma"], gender: "Female", xp: 620, streak: 12,
      courses: [{ courseId: 3, courseName: "UI UX Design", coursePrice: 25000, category: "Design", progress: 100, completedLessons: ["uiux-1", "uiux-2"] }],
    },
    {
      firstName: "Rohan", lastName: "Verma", email: "rohan@brainboost.edu", role: "student",
      phone: "9811223344", bio: "Preparing for Java & DSA interviews",
      skills: ["Java", "DSA", "SQL"], gender: "Male", xp: 185, streak: 3,
      courses: [{ courseId: 4, courseName: "Java Advanced", coursePrice: 35000, category: "Backend & Systems", progress: 50, completedLessons: ["java-1"] }],
    },
    {
      firstName: "Meera", lastName: "Kapoor", email: "meera@brainboost.edu", role: "student",
      phone: "9899887766", bio: "Exploring AI, ML, and Python",
      skills: ["Python", "AI/ML", "NumPy"], gender: "Female", xp: 310, streak: 7,
      courses: [{ courseId: 5, courseName: "Artificial Intelligence", coursePrice: 50000, category: "AI & ML", progress: 50, completedLessons: ["ai-1"] }],
    },
  ];

  for (const u of demoUsers) {
    const exists = await UserModel.findOne({ email: u.email });
    if (!exists) {
      await UserModel.create({ ...u, password: demoPass });
      usersAdded++;
    }
  }

  const demoRooms = [
    {
      roomId: "js-async-lab", name: "JS Async & Promises Lab", topic: "JavaScript", language: "javascript", isPublic: true,
      description: "Practice Promises, async/await, and parallel API calls together.",
      host: { username: "Aarav Patel", email: "aarav@brainboost.edu" },
      code: "async function load() {\n  const res = await Promise.all([Promise.resolve('A'), Promise.resolve('B')]);\n  console.log('Loaded:', res);\n}\nload();\n",
      notes: "# Async Study Notes\n- Use Promise.all for independent tasks.\n",
      users: ["aarav@brainboost.edu", "priya@brainboost.edu"],
      participants: [{ username: "Aarav Patel", email: "aarav@brainboost.edu" }, { username: "Priya Sharma", email: "priya@brainboost.edu" }],
      messages: [{ sender: "Aarav Patel", senderEmail: "aarav@brainboost.edu", message: "Welcome to the JS Async Lab!", messageType: "text" }],
      courseRef: 1,
    },
    {
      roomId: "react-hooks-arena", name: "React Hooks & UI Sandbox", topic: "React", language: "html", isPublic: true,
      description: "Live HTML/CSS & React component design workshop.",
      host: { username: "Priya Sharma", email: "priya@brainboost.edu" },
      code: "<div style='padding:20px;background:#1c1b1e;color:#7eec6d;border-radius:12px;'><h2>React UI Workshop</h2><p>Edit live!</p></div>\n",
      notes: "# Component Design Checklist\n- Keep props minimal and clear.\n",
      users: ["priya@brainboost.edu"],
      participants: [{ username: "Priya Sharma", email: "priya@brainboost.edu" }],
      messages: [{ sender: "Priya Sharma", senderEmail: "priya@brainboost.edu", message: "Drop your UI ideas here!", messageType: "text" }],
      courseRef: 2,
    },
    {
      roomId: "dsa-binary-search", name: "DSA Binary Search Practice", topic: "DSA", language: "python", isPublic: true,
      description: "Master binary search variants and time complexity proofs.",
      host: { username: "Rohan Verma", email: "rohan@brainboost.edu" },
      code: "def binary_search(arr, target):\n    l, r = 0, len(arr) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if arr[m] == target: return m\n        if arr[m] < target: l = m + 1\n        else: r = m - 1\n    return -1\n",
      notes: "# Binary Search Template\n- Always verify boundary condition l <= r.\n",
      users: ["rohan@brainboost.edu", "meera@brainboost.edu"],
      participants: [{ username: "Rohan Verma", email: "rohan@brainboost.edu" }],
      messages: [{ sender: "Rohan Verma", senderEmail: "rohan@brainboost.edu", message: "Let's solve rotated array next!", messageType: "text" }],
    },
  ];

  for (const r of demoRooms) {
    const exists = await RoomModel.findOne({ roomId: r.roomId });
    if (!exists) {
      await RoomModel.create(r);
      roomsAdded++;
    }
  }

  const noteCount = await NoteModel.countDocuments();
  if (noteCount < 3) {
    const extraNotes = [
      {
        title: "React Hooks & State Best Practices", subject: "React",
        description: "When to use useMemo, useCallback, and custom hooks cleanly.",
        content: "# React Hooks\n- Derive state during render instead of redundant useEffect.\n- Clean up timers and socket listeners in useEffect return.",
        tags: ["react", "hooks", "frontend"], courseRef: 2,
        author: { username: "Priya Sharma", email: "priya@brainboost.edu" },
      },
      {
        title: "Python & ML Gradient Descent Summary", subject: "AI/ML",
        description: "Step-by-step math intuition for MSE loss and learning rate tuning.",
        content: "# Gradient Descent\n- Too large lr diverges; too small lr converges slowly.\n- Normalize features before training.",
        tags: ["python", "ml", "ai"], courseRef: 5,
        author: { username: "Meera Kapoor", email: "meera@brainboost.edu" },
      },
    ];
    await NoteModel.insertMany(extraNotes);
    notesAdded += extraNotes.length;
  }

  const contactCount = await ContactMessage.countDocuments();
  if (contactCount === 0) {
    await ContactMessage.insertMany([
      { name: "Aarav Patel", email: "aarav@brainboost.edu", subject: "Course Roadmap", message: "Which course should I take after Javascript Course?", status: "new" },
      { name: "Rohan Verma", email: "rohan@brainboost.edu", subject: "Code Room Feedback", message: "The shared study notes and live runner are super helpful!", status: "reviewed" },
    ]);
    contactsAdded = 2;
  }

  return { usersAdded, roomsAdded, notesAdded, contactsAdded, adminEmail };
}

module.exports = { seedDemoData };
