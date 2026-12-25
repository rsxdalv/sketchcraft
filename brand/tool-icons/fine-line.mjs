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

export const fineSet = (set) => Object.fromEntries(Object.entries(set).map(([id, m]) => [id, fineLine(m)]));
