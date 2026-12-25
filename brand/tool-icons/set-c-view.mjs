// Solid icons: measuring, view and terrain tools.
import { N, C, L, R, W, k, s, f, circ, dot, solid, knob, n2 } from "./solid-kit.mjs";

const G = "var(--ic-green)";
/** solid arrowhead: tip, heading in degrees (0 = right, 90 = down), length, half width */
const head = (x, y, deg, c = N, len = 4, half = 2.75) => {
  const a = (deg * Math.PI) / 180, [dx, dy] = [Math.cos(a), Math.sin(a)];
  const [bx, by] = [x - dx * len, y - dy * len];
  return solid(`M${n2(x)} ${n2(y)}L${n2(bx - dy * half)} ${n2(by + dx * half)}L${n2(bx + dy * half)} ${n2(by - dx * half)}z`, c, 0.8);
};
/** cyan terrain seen from the front, on a navy base */
const base = (d) => k(d, C);

export default {
  protractor: k("M2.500 18.500a9.500 9.500 0 0 1 19 0z", C) + k("M8 18.500a4 4 0 0 1 8 0z", L) + s("M5.300 11.800 7 13.500M12 9v2.500M2.800 16h2.200", N, 1.25) + s("M12 18.500 19.500 5", N, 2) + dot(12, 18, 1.500, N),
  axes: s("M7 16.5V4.5", C, 2.5) + head(7, 2, -90, C) + s("M7 16.5 17.5 19.5", R, 2.5) + head(21.6, 20.7, 16, R) + s("M7 16.5 16 9.5", G, 2.5) + head(19.3, 6.9, -38, G) + knob(7, 16.5, N, 2),
  dimension: k("M3.5 14.5h17v6h-17z", C) + s("M3.5 3v9M20.5 3v9", N, 2) + s("M7.5 7.5h9", N, 2) + head(4.8, 7.5, 180) + head(19.2, 7.5, 0),
  text: k("M7.5 2.5h14v13h-14z", L) + s("M10.800 12.500 14.500 5.500 18.200 12.500M12.100 10.300h4.800", N, 2) + s("M3.500 20.500 7.500 16.500", N, 2) + knob(3.500, 20.500, C, 1.5),
  zoom: s("M15.5 15.5 20.5 20.5", N, 4) + circ(10.5, 10.5, 7.5, C) + circ(10.5, 10.5, 4.75, L, 1.25) + s("M8.25 10.5h4.5M10.5 8.25v4.5", N, 1.75),
  section: k("M5 14.5 12 18l7-3.5V18l-7 3.5L5 18z", L) + solid("M12 18l7-3.5V18l-7 3.5z", N) + k("M2 11.5 12 7l10 4.5L12 16z", C) + s("M5 8.500V6l7-3.500L19 6v2.500", N, 1.5),
  zoomwindow: k("M2.5 3h15v12h-15z", L) + knob(2.5, 3) + knob(17.5, 3) + knob(2.5, 15) + s("M17.5 17.5 21 21", N, 3.5) + circ(14, 14, 5.25, C),
  position: k("M2.5 18.500c0-1.700 4.300-3 9.500-3s9.500 1.300 9.500 3-4.300 3-9.500 3-9.500-1.300-9.500-3z", L) + k("M8 9.500a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V14h-1.500v4.500h-5V14H8z", C) + circ(12, 4.200, 2.400, N),
  smoove: base("M2 21c3.500 0 4.500-9 10-9s6.500 9 10 9z") + s("M12 9V5", N, 2.5) + head(12, 1.750, -90, N, 4.500, 3.500),
  stamp: base("M2 21.500 5.500 16.500h13l3.500 5z") + k("M7 11h10v5.500H7z", N) + s("M12 2.200v2", N, 2.5) + head(12, 8.800, 90, N, 4, 3.500),
  drape: base("M2 21.500c3.500 0 4.500-8 10-8s6.500 8 10 8z") + s("M5 4h14", N, 1.75, "3 2.500") + s("M12 6.500v2", N, 2) + head(12, 11, 90, N, 3.500, 3) + s("M6.200 18.300C8 15.500 9.800 13.600 12 13.600s4 1.900 5.800 4.700", R, 2),
  flipedge: k("M2.5 12 12 2.5v19z", C) + k("M21.5 12 12 2.5v19z", L) + s("M12 3.5v17", N, 3) + s("M6 12h12", R, 2, "2 3"),
  terrain: k("M2 20 8.500 7.500l4 6 3.500-7L22 20z", C) + solid("M16 6.500 22 20h-6.500l-1.200-7z", N) + solid("M8.500 7.500 11 11.300l-2.300 1.500-2.300-1.200z", N, 1),
  place: k("M12 21.500s-7-6.200-7-11.700a7 7 0 0 1 14 0c0 5.500-7 11.700-7 11.700z", C) + circ(12, 9.800, 2.700, W),
};
