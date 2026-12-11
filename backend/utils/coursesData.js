const defaultCourses = [
  {
    courseId: 1, title: "Javascript Course", category: "Web Development", level: "Beginner",
    duration: "6 Weeks", instructor: "Aarav Sharma", price: 45000, rating: 4.9, studentsCount: 420,
    image: "/Images/Course_Images/javascript.jpg",
    description: "Learn JavaScript fundamentals including variables, functions, loops, objects, async programming, and DOM manipulation.",
    syllabus: [
      { lessonId: "js-1", title: "Variables, Types & Functions", duration: "20 min", content: "Master let/const, arrow functions, and scope.", language: "javascript", codeStarter: "const greet = (n) => `Welcome ${n}!`;\nconsole.log(greet('Student'));\n" },
      { lessonId: "js-2", title: "Arrays, Higher-Order Methods & Objects", duration: "25 min", content: "Use map, filter, reduce, and destructuring.", language: "javascript", codeStarter: "const scores = [78, 92, 85, 98];\nconsole.log('High:', scores.filter((s) => s >= 85));\n" },
      { lessonId: "js-3", title: "Promises & Async/Await", duration: "30 min", content: "Event loop, Promise chaining, and async/await.", language: "javascript", codeStarter: "Promise.resolve('Async JS Ready').then(console.log);\n" },
    ],
  },
  {
    courseId: 2, title: "ReactJs Course", category: "Web Development", level: "Intermediate",
    duration: "8 Weeks", instructor: "Priya Nair", price: 40000, rating: 4.8, studentsCount: 380,
    image: "/Images/Course_Images/react_2.jpg",
    description: "Master React.js components, state management, custom hooks, routing, and real-world project architecture.",
    syllabus: [
      { lessonId: "react-1", title: "JSX, Props & Composition", duration: "25 min", content: "Design reusable UI building blocks with props.", language: "javascript", codeStarter: "const badge = (t, l) => `[${l}] ${t}`;\nconsole.log(badge('React Hooks', 'Intermediate'));\n" },
      { lessonId: "react-2", title: "useState, useEffect & Custom Hooks", duration: "35 min", content: "Manage local state, side effects, and hooks.", language: "javascript", codeStarter: "let c = 10; console.log('Counter:', ++c);\n" },
      { lessonId: "react-3", title: "Interactive UI State & Preview", duration: "30 min", content: "Structure context providers and live previews.", language: "html", codeStarter: "<div style='padding:20px;background:#121212;color:#7eec6d;border-radius:12px;'><h2>React Preview</h2></div>\n" },
    ],
  },
  {
    courseId: 3, title: "UI UX Design", category: "Design", level: "Beginner",
    duration: "5 Weeks", instructor: "Meera Kapoor", price: 25000, rating: 4.7, studentsCount: 295,
    image: "/Images/Course_Images/ui_ux.jpg",
    description: "Create user-centered digital products covering visual hierarchy, color theory, wireframing, and usability testing.",
    syllabus: [
      { lessonId: "uiux-1", title: "Visual Hierarchy & Typography", duration: "20 min", content: "Use scale, contrast, spacing, and rhythm.", language: "html", codeStarter: "<div style='padding:24px;background:#1c1b1e;color:#fff;border:1px solid #7eec6d;border-radius:12px;'><h1>Visual Hierarchy</h1></div>\n" },
      { lessonId: "uiux-2", title: "Accessible Color Systems & Tokens", duration: "25 min", content: "Design WCAG-compliant palettes and layout grids.", language: "css", codeStarter: ".card { background: #1c1b1e; color: #f4f4f6; border: 1px solid #7eec6d; padding: 16px; }\n" },
    ],
  },
  {
    courseId: 4, title: "Java Advanced", category: "Backend & Systems", level: "Advanced",
    duration: "10 Weeks", instructor: "Rohan Verma", price: 35000, rating: 4.8, studentsCount: 310,
    image: "/Images/Course_Images/java.jpg",
    description: "Deepen Java skills with multithreading, concurrency, collections, data structures, and design patterns.",
    syllabus: [
      { lessonId: "java-1", title: "Generics & Collections Framework", duration: "30 min", content: "Choose HashMap, TreeMap, and ConcurrentHashMap.", language: "java", codeStarter: "public class Main { public static void main(String[] args) { System.out.println(\"Java Collections\"); } }\n" },
      { lessonId: "java-2", title: "Threads & CompletableFuture", duration: "35 min", content: "Build thread-safe concurrent pipelines.", language: "java", codeStarter: "public class Lab { public static void main(String[] args) { System.out.println(\"Async Ready\"); } }\n" },
    ],
  },
  {
    courseId: 5, title: "Artificial Intelligence", category: "AI & ML", level: "Intermediate",
    duration: "10 Weeks", instructor: "Dr. Kavita Iyer", price: 50000, rating: 4.9, studentsCount: 510,
    image: "/Images/Course_Images/ai.jpg",
    description: "Explore AI and Machine Learning from foundations to neural networks, NLP, and model evaluation.",
    syllabus: [
      { lessonId: "ai-1", title: "Linear Regression & Gradient Descent", duration: "30 min", content: "Understand cost functions and feature scaling.", language: "python", codeStarter: "w, b, lr = 0.0, 0.0, 0.01\nprint(f'weight={w}, bias={b}')\n" },
      { lessonId: "ai-2", title: "Neural Networks & Activations", duration: "35 min", content: "Perceptrons, ReLU/Sigmoid, and backpropagation.", language: "javascript", codeStarter: "const sigmoid = (z) => 1 / (1 + Math.exp(-z));\nconsole.log('sigmoid(2.5) =', sigmoid(2.5).toFixed(3));\n" },
    ],
  },
  {
    courseId: 6, title: "Block Chain", category: "Blockchain", level: "Advanced",
    duration: "8 Weeks", instructor: "Vikram Desai", price: 80000, rating: 4.7, studentsCount: 215,
    image: "/Images/Course_Images/block.jpg",
    description: "Understand distributed ledgers, cryptographic hashing, consensus algorithms, smart contracts, and dApps.",
    syllabus: [
      { lessonId: "bc-1", title: "Cryptographic Hashing & Blocks", duration: "25 min", content: "Block hashes, previousHash pointers, and nonces.", language: "javascript", codeStarter: "console.log({ index: 0, data: 'Genesis', prevHash: '00000000' });\n" },
      { lessonId: "bc-2", title: "Smart Contracts & Consensus", duration: "30 min", content: "PoW vs PoS and smart contract state transitions.", language: "javascript", codeStarter: "const ledger = { alice: 75, bob: 65 };\nconsole.log('Ledger:', ledger);\n" },
    ],
  },
];

module.exports = { defaultCourses };
