// The three candidate sets of tool icons. Each set is drawn in its own file on a
// 24px grid; build.mjs bakes the colors in and writes plain SVG files.
import a from "./set-a.mjs";
import b from "./set-b.mjs";
import c from "./set-c.mjs";

export const tidy = (set) => Object.fromEntries(Object.entries(set).map(([id, m]) => [id, m.replace(/(\.\d*?)0+(?=[^\d])/g, (_, d) => (d === "." ? "" : d))]));
export const SETS = {
  a: { name: "Fine", icons: tidy(a) },
  b: { name: "Medium", icons: tidy(b) },
  c: { name: "Solid", icons: tidy(c) },
};
export const COLORS = {
  light: { navy: "#16294d", cyan: "#27b4dc", pale: "#cfe5f6", red: "#e0393e", white: "#ffffff", green: "#2a9461" },
  // dark skins: pale blue draws the outline and navy fills the surfaces
  dark: { navy: "#cfe5f6", cyan: "#2ab6e0", pale: "#2c4a7c", red: "#ff5a5f", white: "#16294d", green: "#4fd08a" },
};
export const svg = (inner, attrs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"${attrs}>${inner}</svg>`;
