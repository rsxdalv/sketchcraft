// Gives the Solid drawings the Fine set's line weight without touching their
// shapes or colors: 1.5 outlines become 1.25, and heavy lines come down further.
const OUTLINE = 1.25;
const n = (x) => String(+x.toFixed(2));
const line = (w) => (w <= 1.5 ? (w * OUTLINE) / 1.5 : OUTLINE + (w - 1.5) * 0.3);

export const fineLine = (inner) =>
  inner
    // a "tube" is one path drawn twice: a wide outline, then the color inside it
    .replace(
      /<path d="([^"]+)"([^>]*?) stroke-width="([\d.]+)"([^>]*)\/><path d="\1"([^>]*?) stroke-width="([\d.]+)"([^>]*)\/>|stroke-width="([\d.]+)"/g,
      (m, d, a, outer, b, c, color, e, single) => {
        if (single) return `stroke-width="${n(line(+single))}"`;
        if (+outer <= +color) return m.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${n(line(+w))}"`);
        const fill = +color * 0.85;
        return `<path d="${d}"${a} stroke-width="${n(fill + 2 * OUTLINE)}"${b}/><path d="${d}"${c} stroke-width="${n(fill)}"${e}/>`;
      },
    );

// Lighter bodies under a darker outline. On dark themes the outline is the
// light color, so there the bodies go deeper instead.
export const SOLID_COLORS = {
  light: { navy: "#0d1b38", cyan: "#66d3f0", pale: "#e2f4fd", red: "#ef4a4f", white: "#ffffff", green: "#3bb578" },
  dark: { navy: "#eef7ff", cyan: "#14789e", pale: "#22406e", red: "#ff5a5f", white: "#0f1c36", green: "#2e9d66" },
};

// Solid navy areas that become a light body inside an outline: for each tool,
// which of its navy-filled parts (counted from 0) get which color. Parts not
// listed (arrowheads, dots, the pencil lead) stay navy.
const all = (color, ...parts) => Object.fromEntries(parts.map((i) => [i, color]));
const BODIES = {
  select: all("cyan", 0), eraser: all("pale", 0), pencil: all("pale", 0), rectangle: all("cyan", 0),
  push_pull: all("cyan", 0), scale: all("cyan", 0, 1, 2), paint_bucket: all("pale", 0), pan: all("pale", 0),
  tape_measure: all("pale", 0), walk: all("pale", 0, 1), arc: all("cyan", 0, 1), arccenter: all("cyan", 0, 1),
  arc3: all("cyan", 0, 1), pie: all("pale", 0), rrect: all("cyan", 0, 1), circle: all("cyan", 1),
  polygon: all("pale", 0, 1, 2, 3, 4, 5), wall: all("pale", 0), roof: all("pale", 0), column: all("pale", 0, 1),
  axes: all("pale", 0), section: all("cyan", 0), zoomwindow: all("cyan", 0, 1, 2), position: all("cyan", 0),
  stamp: all("pale", 0), terrain: { 0: "pale", 1: "white" }, spline: all("cyan", 0, 1), vpaint: all("cyan", 0, 1),
  tpaint: all("white", 0), room: all("white", 0), window: all("pale", 0, 1), knife: all("cyan", 0),
  insertloop: all("pale", 0, 1),
};

const NAVY = "var(--ic-navy)";
export const lighten = (id, inner) => {
  let n = -1;
  return inner.replace(/<(path|circle)\b[^>]*\/>/g, (el) => {
    if (!el.includes(`fill="${NAVY}"`)) return el;
    const color = BODIES[id]?.[++n];
    if (!color) return el;
    const bare = el.replace(/ stroke(-width)?="[^"]*"/g, "");
    return bare.replace(`fill="${NAVY}"`, `fill="var(--ic-${color})"`).replace("/>", ` stroke="${NAVY}" stroke-width="${OUTLINE}"/>`);
  });
};

export const fineSet = (set) => Object.fromEntries(Object.entries(set).map(([id, m]) => [id, lighten(id, fineLine(m))]));
