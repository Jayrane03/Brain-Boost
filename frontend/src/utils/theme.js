export const THEME_OPTIONS = [
  { id: "forest", label: "🌲 Forest" },
  { id: "midnight", label: "🌌 Midnight" },
  { id: "light", label: "☀️ Light" },
];

const THEME_KEY = "brainboost-theme";

export function getStoredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  return THEME_OPTIONS.some((t) => t.id === saved) ? saved : "forest";
}

export function applyTheme(themeId) {
  const valid = THEME_OPTIONS.some((t) => t.id === themeId) ? themeId : "forest";
  document.documentElement.setAttribute("data-theme", valid);
  localStorage.setItem(THEME_KEY, valid);
  return valid;
}
