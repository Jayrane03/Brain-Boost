const STARTER_CODE = {
  javascript: `// Welcome to BrainBoost Collaborative Code Room!\nfunction greet(name) {\n  return \`Hello, \${name}! Ready to code together?\`;\n}\n\nconsole.log(greet("Team"));\n`,
  python: `# Welcome to BrainBoost Python Study Room\ndef greet(name):\n    return f"Hello, {name}! Ready to solve problems?"\n\nprint(greet("Team"))\n`,
  html: `<!-- BrainBoost Live HTML/CSS Sandbox -->\n<div style="font-family: system-ui; padding: 24px; background: #141418; color: #f4f4f6; border-radius: 12px; border: 1px solid #7eec6d;">\n  <h2 style="color: #7eec6d; margin-top: 0;">BrainBoost Live Preview</h2>\n  <p>Edit this HTML and click Run to preview live!</p>\n</div>\n`,
  css: `/* BrainBoost CSS Playground */\nbody {\n  background: #121212;\n  color: #7eec6d;\n  font-family: system-ui, sans-serif;\n}\n`,
  java: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello from BrainBoost Java Room!");\n  }\n}\n`,
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello from BrainBoost C++ Room!" << endl;\n  return 0;\n}\n`,
  typescript: `// BrainBoost TypeScript Room\ninterface Learner {\n  name: string;\n  topic: string;\n}\n\nconst user: Learner = { name: "Student", topic: "TypeScript" };\nconsole.log(\`\${user.name} is practicing \${user.topic}\`);\n`,
};

module.exports = { STARTER_CODE };
