export function executeRoomCode(language, code) {
  if (language === "html") {
    return { htmlPreview: code, outputLines: [] };
  }
  if (language === "css") {
    return {
      htmlPreview: `<style>${code}</style><div class="card"><h3>CSS Preview</h3><p>Applied!</p></div>`,
      outputLines: [],
    };
  }
  if (language === "javascript" || language === "typescript") {
    const logs = [];
    const mockConsole = {
      log: (...args) =>
        logs.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ")),
      error: (...args) => logs.push("ERROR: " + args.map(String).join(" ")),
      warn: (...args) => logs.push("WARN: " + args.map(String).join(" ")),
    };
    try {
      const executable =
        language === "typescript"
          ? code.replace(/:\s*[A-Za-z0-9_<>[\]| ]+(?=\s*[=,;)])/g, "")
          : code;
      const result = new Function("console", executable)(mockConsole);
      if (result !== undefined) logs.push(`=> ${String(result)}`);
      if (logs.length === 0) logs.push("✓ Executed cleanly.");
    } catch (err) {
      logs.push(`❌ Runtime Error: ${err.message}`);
    }
    return { htmlPreview: "", outputLines: logs };
  }
  return {
    htmlPreview: "",
    outputLines: [`ℹ️ In-browser runner supports JS/HTML/CSS. Your ${language.toUpperCase()} code is synced & saved to MongoDB!`],
  };
}
