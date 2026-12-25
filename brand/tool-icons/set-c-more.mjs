// Solid icons for tools added in SketchCraft after 0.3.4.
import { N, C, L, R, W, k, s, f, circ, dot, solid, knob } from "./solid-kit.mjs";

/** fat cyan line with a navy outline */
const tube = (d, c = C, w = 2.5) => s(d, N, w + 2.5) + s(d, c, w);
const arrow = (d, c = N) => solid(d, c, 1);

export default {
  spline: tube("M4 17C8.5 17 8 7 12 7s3.5 10 8 10") + knob(4, 17) + circ(12, 7, 1.9, R) + knob(20, 17),
  torus: `<ellipse cx="12" cy="12" rx="9.5" ry="6.75" fill="${C}" stroke="${N}" stroke-width="1.5"/>` + k("M7.5 11.2c1-1.5 2.6-2.2 4.5-2.2s3.500.7 4.500 2.2c-1 1.500-2.600 2.200-4.500 2.200s-3.500-.7-4.500-2.200z", L),
  vpaint: k("M12 4 20.500 18.500h-17z", C) + circ(12, 4.500, 2.500, R) + knob(3.750, 18.500, N, 1.750) + knob(20.250, 18.500, N, 1.750),
  tpaint: k("M3.500 3.500h17v17h-17z", L) + f("M3.500 3.500h8.500v8.500H3.500zM12 12h8.500v8.500H12z", C) + k("M3.500 3.500h17v17h-17z") + solid("M11 15.500 18.500 8l2.500 2.500-7.500 7.500-3.500 1z", N),
  room: k("M3 4.500h18v15H3z", N) + f("M6 7.500h12v9H6z", C) + f("M10 16h4v4.250h-4z", L),
  wallpull: k("M3.500 5.500 8 3.500v17l-4.500-2z", L) + k("M8 3.500l3.500 2v17l-3.500-2z", C) + s("M13 12h5", R, 2.25) + arrow("M17 8.250 22 12l-5 3.750z", R),
  door: k("M6 3.500h12v17H6z", L) + k("M6 3.500 15 6v16l-9-1.500z", C) + dot(12.750, 13, 1.3, N) + s("M3 20.500h3M18 20.500h3"),
  window: k("M4 4h16v15H4z", N) + f("M6.500 6.500h4.500v4.250H6.500zM13 6.500h4.500v4.250H13zM6.500 12.500h4.500v4H6.500zM13 12.500h4.500v4H13z", C) + solid("M3 19.500h18v1.500H3z", N, 1),
  knife: k("M3.500 14.500h17v6h-17z", C) + s("M12 14.500v6", R, 1.75, "2 1.600") + k("M5.500 13 14.500 4l2.500 2.500-5.500 6.500z", L) + solid("M14 4.500 17.500 2.500 21 6l-2 3.500z", N),
  inset: k("M3 4h18v16H3z", L) + k("M8 8.500h8v7H8z", C) + s("M3.500 4.500 8 8.500M20.500 4.500 16 8.500M3.500 19.500 8 15.500M20.500 19.500 16 15.500"),
  insertloop: k("M3 6.500h18v11H3z", C) + f("M3.750 7.250h7.500v9.500h-7.500z", L) + s("M12 3.500v17", R, 2) + knob(12, 4, N) + knob(12, 20, N),
};
