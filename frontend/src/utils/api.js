import BASE_URL from "../services";

export async function parseJsonSafe(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {
      status: "Error",
      message:
        response.status === 413
          ? "File is too large. Please upload a smaller file."
          : `Server returned an unexpected response (${response.status}).`,
    };
  }
}

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("authToken");
  const headers = { ...(options.headers || {}) };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const err = new Error(data.message || `Request failed (${response.status})`);
    err.status = response.status;
    err.code = data.code;
    throw err;
  }
  return data;
}

export function validateFileSize(file, maxMB = 10) {
  if (!file) return null;
  const maxBytes = maxMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `File "${file.name}" (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds the ${maxMB}MB limit.`;
  }
  return null;
}

export function parseSkills(skills) {
  if (Array.isArray(skills)) return skills;
  if (typeof skills === "string") {
    const trimmed = skills.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        return JSON.parse(trimmed);
      } catch {
        return [];
      }
    }
    return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}
