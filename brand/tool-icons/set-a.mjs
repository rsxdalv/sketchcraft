/* A. Fine: thin 1.25 outline, softly rounded joins, pale blue surfaces with a
   cyan second part. Red only marks an action: a pull, a direction, a position. */
const [N, C, L, R] = ["navy", "cyan", "pale", "red"].map((n) => `var(--ic-${n})`);
const LINE = 1.25;

/** outlined shape */
const k = (d, fill = "none", w = LINE) => `<path d="${d}" fill="${fill}" stroke="${N}" stroke-width="${w}"/>`;
/** line */
const s = (d, c = N, w = LINE, dash) => `<path d="${d}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const circ = (x, y, r, fill = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${N}" stroke-width="${LINE}"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const handle = (x, y, r = 1.4) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx=".3" fill="${C}" stroke="${N}" stroke-width="1.1"/>`;
const turn = (deg, inner, x = 12, y = 12) => `<g transform="rotate(${deg} ${x} ${y})">${inner}</g>`;
/** solid arrowhead with slightly softened corners: tip, heading in degrees (0 = right, 90 = down) */
const head = (x, y, deg, c = N, len = 3, half = 2) =>
  `<path d="M0 0L${-len} ${half}V${-half}z" transform="translate(${x} ${y}) rotate(${deg})" fill="${c}" stroke="${c}" stroke-width=".5"/>`;

const CUBE = { top: "M12 6.4 18 9.2 12 12 6 9.2z", left: "M6 9.2 12 12v5.6L6 14.8z", right: "M18 9.2 12 12v5.6l6-2.8z" };
const PULL = s("M12 5V4", R, 1.8) + head(12, 1.2, -90, R, 2.8, 2.5);
const MOVE = `<path d="M12 2 14.8 5.4H12.9V8.2H11.1V5.4H9.2z" fill="${N}" stroke="${N}" stroke-width=".5"/>`;
const SPIN = s("M3.5 10.9A8.6 8.6 0 0 1 17.9 5.75", N, 1.4) + head(20.5, 9.3, 57, N, 3.6, 2.3);
const DIAG = s("M13.3 10.7 15.3 8.7") + head(16.9, 7.1, -45, N, 2.7, 1.9);
const GLANCE = s("M18.3 4.7C16.5 3.4 14.4 2.7 12 2.7c-1.6 0-3.1.3-4.5.9") + head(4.9, 5.2, 149, N, 2.9, 1.9);
const LIMBS = ["M9.9 9.3 12.6 11.6 15 12.5", "M9.2 9.3 6.2 10.5 5.2 13.3", "M9.6 14.3 12.5 16.3 14 20.2", "M9.3 14.3 7.9 17.3 4.9 20.2"].join("");
const TORSO = "M10 9.2 9.5 14";

export default {
  select: s("M6.3 3.2H18M20.8 6.3V18M18 20.8H6.3M3.2 18V6.3", N, 1.25, "2 2.7") + [[3.2, 3.2], [20.8, 3.2], [3.2, 20.8], [20.8, 20.8]].map(([x, y]) => handle(x, y)).join("") + k("M7.8 6.6 17.4 13.4 13.5 14.2 15.5 17.9 13.3 19 11.4 15.3 8.7 18.2z", L),
  eraser: turn(-45, k("M9 7.2h7.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H9z", L) + k("M9 7.2H5.5A1.5 1.5 0 0 0 4 8.7v5a1.5 1.5 0 0 0 1.5 1.5H9z", C), 11, 11.2) + s("M9.5 19.7H20.8"),
  pencil: turn(-45, k("M5 9.3h12.3v5.4H5z", L) + k("M5 9.3v5.4L.2 12z", L) + `<path d="M.2 12 3.2 10.3v3.4z" fill="${N}"/>` + k("M17.3 9.3h2.2v5.4h-2.2z", C) + k("M19.5 9.3h2a1.7 1.7 0 0 1 1.7 1.7v2a1.7 1.7 0 0 1-1.7 1.7h-2z", R)),
  rectangle: k("M2.8 6h18.4v12H2.8z", L),
  push_pull: k(CUBE.top, L) + k(CUBE.left, L) + k(CUBE.right, C) + PULL + turn(180, PULL),
  move: [0, 90, 180, 270].map((a) => turn(a, MOVE)).join("") + `<rect x="9.9" y="9.9" width="4.2" height="4.2" rx=".4" fill="${C}"/>`,
  rotate: circ(12, 12, 4, L) + SPIN + turn(180, SPIN),
  scale: k("M4 4h16v16H4z", L) + [[4, 4], [20, 4], [4, 20], [20, 20]].map(([x, y]) => handle(x, y, 1.6)).join("") + DIAG + turn(180, DIAG),
  paint_bucket: k("M10.7 4.7 2.9 12.1 9.2 19.1 17.9 12.1z", L) + turn(46, `<ellipse cx="14.3" cy="8.4" rx="5.15" ry="1.5" fill="${C}" stroke="${N}" stroke-width="${LINE}"/>`, 14.3, 8.4) + s("M7.5 10.4C6.4 6.5 7 2.6 9.6 2.6c1.5 0 2.4.9 2.7 2.5") + k("M19.6 14.2c1.3 1.8 2.1 3 2.1 4.2a2.1 2.1 0 0 1-4.2 0c0-1.2.8-2.4 2.1-4.2z", C),
  orbit: turn(-14, `<ellipse cx="12" cy="12" rx="10" ry="3.3" stroke="${C}" stroke-width="1.6"/>`) + circ(12, 12, 6.6, L) + turn(-14, s("M2 12A10 3.3 0 0 0 22 12", C, 1.6) + dot(18.3, 14.56, 1.9, R)),
  pan: k("M8 13.5V5.6a1.5 1.5 0 0 1 3 0V3.9a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0v2.9a1.5 1.5 0 0 1 3 0v6.2c0 4.2-2.7 7-6.5 7-3 0-5-1.4-6.4-4L3.9 12.9a1.5 1.5 0 0 1 2.6-1.5z", L) + s("M11 5.6V11M14 5.4V11M17 8.3V11.5"),
  tape_measure: k("M13.8 13.9h6v3.9h-6z", C) + `<path d="M17 14v1.9" stroke="${N}" stroke-width="1.1" stroke-linecap="butt"/>` + k("M19.8 12.9h2v5.9h-2z", C) + k("M2.2 9a4.5 4.5 0 0 1 4.5-4.5h2.6a4.7 4.7 0 0 1 4.7 4.7V19.3H3.4a1.2 1.2 0 0 1-1.2-1.2z", L) + circ(8.1, 10.8, 3.1, C),
  ai_render: s("M9 2.2V5M15 2.2V5M9 19v2.8M15 19v2.8M2.2 9H5M2.2 15H5M19 9h2.8M19 15h2.8") + `<rect x="5" y="5" width="14" height="14" rx="1.8" fill="${L}" stroke="${N}" stroke-width="${LINE}"/>` + s("M7.9 15.2 10.5 8.8 13.1 15.2M8.8 13.2h3.4M15.9 8.8v6.4", N, 1.5),
  look_around: k("M2.2 12C5 8.3 8.4 6.7 12 6.7s7 1.6 9.8 5.3c-2.8 3.7-6.2 5.3-9.8 5.3S5 15.7 2.2 12z", L) + circ(12, 12, 3.1, C) + dot(12, 12, 1.1, N) + GLANCE + turn(180, GLANCE),
  walk: s(LIMBS, N, 3.7) + s(TORSO, N, 4.7) + s(LIMBS, L, 1.3) + s(TORSO, L, 2.2) + circ(11, 4, 2.1, L) + s("M16 8.2h2.8", R, 1.5) + head(21.9, 8.2, 0, R, 2.7, 2),
};
