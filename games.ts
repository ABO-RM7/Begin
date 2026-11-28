// Visual identity per game (presentation only). Names/descriptions/rules come from the database.
export const GAME_STYLE: Record<string, { color: string; soft: string; icon: string }> = {
  "seen-jeem": { color: "#E4572E", soft: "#FCE3DB", icon: "؟" },
  click:       { color: "#17A2B8", soft: "#D9F2F6", icon: "👆" },
  kahoot:      { color: "#6C4CF1", soft: "#E6E0FD", icon: "⚡" },
  list:        { color: "#2E9E6B", soft: "#DAF1E6", icon: "☰" },
  auction:     { color: "#F0A202", soft: "#FDEFCB", icon: "🔨" },
  "no-repeat": { color: "#D6336C", soft: "#FADCE7", icon: "🚫" },
};
export const styleFor = (slug: string) =>
  GAME_STYLE[slug] ?? { color: "#1B1B3A", soft: "#E8E8F0", icon: "★" };
