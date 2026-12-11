const Quiz = require("../models/Quiz");

const defaultQuizzes = [
  {
    courseId: 1,
    title: "JavaScript Mastery Check",
    questions: [
      {
        prompt: "Which method creates a new array by transforming every element?",
        options: ["forEach()", "map()", "filter()", "push()"],
        correctIndex: 1,
        explanation: "Array.prototype.map() returns a new transformed array of the same length.",
      },
      {
        prompt: "What does `Promise.all([p1, p2])` resolve to?",
        options: ["The first settled promise", "An array of resolved values", "Only p2's value", "A boolean"],
        correctIndex: 1,
        explanation: "Promise.all waits for all promises to fulfill and resolves with an array of results.",
      },
      {
        prompt: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctIndex: 2,
        explanation: "const creates a block-scoped binding that cannot be reassigned.",
      },
    ],
  },
  {
    courseId: 2,
    title: "ReactJs Assessment",
    questions: [
      {
        prompt: "Which hook runs side effects like data fetching after render?",
        options: ["useState", "useEffect", "useRef", "useMemo"],
        correctIndex: 1,
        explanation: "useEffect synchronizes a component with external systems after commit.",
      },
      {
        prompt: "Why should list items in React have a stable `key` prop?",
        options: ["To style CSS", "To help React reconcile DOM updates efficiently", "To trigger re-renders", "To enable routing"],
        correctIndex: 1,
        explanation: "Keys identify which items changed, were added, or were removed.",
      },
      {
        prompt: "How do you pass data from a parent component to a child?",
        options: ["Props", "Redux only", "LocalStorage", "Cookies"],
        correctIndex: 0,
        explanation: "Props are the primary top-down data flow mechanism in React.",
      },
    ],
  },
  {
    courseId: 3,
    title: "UI/UX Design Principles Quiz",
    questions: [
      {
        prompt: "What is the primary purpose of visual hierarchy?",
        options: ["Add more colors", "Guide user attention to key actions first", "Hide navigation", "Use smaller fonts"],
        correctIndex: 1,
        explanation: "Scale, contrast, and spacing direct users through content naturally.",
      },
      {
        prompt: "What does WCAG primarily define?",
        options: ["Database indexing", "Web accessibility contrast & usability standards", "Server routing", "Image compression"],
        correctIndex: 1,
        explanation: "WCAG ensures digital interfaces remain readable and accessible.",
      },
    ],
  },
  {
    courseId: 4,
    title: "Java Advanced Check",
    questions: [
      {
        prompt: "Which collection provides thread-safe concurrent key-value access?",
        options: ["ArrayList", "HashMap", "ConcurrentHashMap", "LinkedList"],
        correctIndex: 2,
        explanation: "ConcurrentHashMap supports safe concurrent reads and segmented writes.",
      },
      {
        prompt: "What does `CompletableFuture.supplyAsync(...)` return?",
        options: ["An integer", "A future representing an async computation", "A thread pool", "A static string"],
        correctIndex: 1,
        explanation: "CompletableFuture enables non-blocking async composition in Java.",
      },
    ],
  },
  {
    courseId: 5,
    title: "AI & ML Foundations Quiz",
    questions: [
      {
        prompt: "What happens if the gradient descent learning rate is far too large?",
        options: ["Training slows gently", "Loss can overshoot and diverge", "Model memorizes 0 weights", "Epochs become negative"],
        correctIndex: 1,
        explanation: "Excessive step sizes cause updates to overshoot the minimum.",
      },
      {
        prompt: "Which activation outputs max(0, z)?",
        options: ["Sigmoid", "Tanh", "ReLU", "Softmax"],
        correctIndex: 2,
        explanation: "ReLU (Rectified Linear Unit) outputs z when positive and 0 otherwise.",
      },
    ],
  },
  {
    courseId: 6,
    title: "Blockchain Fundamentals Quiz",
    questions: [
      {
        prompt: "How are blocks cryptographically linked in a blockchain?",
        options: ["By storing the previous block's hash", "By alphabetical titles", "By CSS classes", "By IP address"],
        correctIndex: 0,
        explanation: "Each block includes the hash of the preceding block, making history tamper-evident.",
      },
      {
        prompt: "What is a smart contract?",
        options: ["A PDF document", "Deterministic code deployed on a blockchain", "A browser cookie", "A SQL table"],
        correctIndex: 1,
        explanation: "Smart contracts execute deterministic state transitions on-chain.",
      },
    ],
  },
];

async function seedQuizzes() {
  try {
    const count = await Quiz.countDocuments();
    if (count === 0) {
      await Quiz.insertMany(defaultQuizzes);
      console.log(`🧠 Seeded ${defaultQuizzes.length} course quizzes into MongoDB`);
    }
  } catch (err) {
    console.error("⚠️ Error seeding quizzes:", err.message);
  }
}

module.exports = { seedQuizzes };
