export const TOPICS = [
  "All",
  "General",
  "JavaScript",
  "React",
  "Python",
  "Java",
  "C++",
  "DSA",
  "AI/ML",
  "Web Dev",
  "UI/UX",
  "Blockchain",
];

export const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "html", label: "HTML / Live Preview" },
  { value: "css", label: "CSS" },
  { value: "typescript", label: "TypeScript" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

export const LANGUAGE_TEMPLATES = {
  javascript: `// JavaScript Room\nconsole.log("Hello from BrainBoost Code Room!");\n`,
  python: `# Python Room\ndef solve():\n    print("Hello from Python Study Room!")\n\nsolve()\n`,
  html: `<div style="padding: 20px; font-family: sans-serif; color: #7eec6d; background: #121212; border-radius: 10px;">\n  <h2>Live HTML Preview</h2>\n  <p>Edit and click Run Code!</p>\n</div>\n`,
  css: `body {\n  background: #121212;\n  color: #7eec6d;\n}\n`,
  java: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello Java!");\n  }\n}\n`,
  cpp: `#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello C++!" << endl;\n  return 0;\n}\n`,
  typescript: `const greeting: string = "Hello TypeScript!";\nconsole.log(greeting);\n`,
};
