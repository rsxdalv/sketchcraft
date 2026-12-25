// Solid icons: drawing, shaping and building tools.
import { N, C, L, R, W, k, s, f, circ, dot, solid, knob } from "./solid-kit.mjs";

/** a fat cyan band with a navy edge and flat ends */
const band = (d, outer = 6.500, inner = 3.500) => (s(d, N, outer) + s(d, C, inner)).replaceAll('"/>', '" stroke-linecap="butt"/>');
const HEX = "M12 3 19.800 7.500v9L12 21 4.200 16.500v-9z";

export default {
  // ends first, then the bulge: a filled bow standing on its two ends
  arc: k("M4 17.500C4 9.800 7.500 5.500 12 5.500s8 4.300 8 12z", C) + knob(4, 17.500, N, 1.750) + knob(20, 17.500, N, 1.750),
  // center, start, swing: a quarter turn around a marked center
  arccenter: s("M5 6.500V19h12.500", N, 1.500, "1.500 2.600") + s("M5 5a14 14 0 0 1 14 14", N, 5) + s("M5 5a14 14 0 0 1 14 14", C, 2) + circ(5, 19, 2.500, L) + knob(5, 5, N, 1.750) + knob(19, 19, N, 1.750),
  // three points on one curve
  arc3: s("M4.500 17.500a8 8 0 1 1 15 0", N, 2.250) + knob(4.500, 17.500, N, 2) + knob(19.500, 17.500, N, 2) + knob(12, 5.700, R, 2.250),
  pie: k("M11 13V4.500A8.500 8.500 0 1 0 19.500 13z", C) + k("M14 10V2.500A7.500 7.500 0 0 1 21.500 10z", N),
  // one side drawn, then the other pulled out: a tilted box with its first side heavy
  rrect: k("M3.500 13.500 10 2.500l10.500 6L14 19.500z", C) + s("M3.500 13.500 14 19.500", N, 3) + knob(3.500, 13.500, N, 2) + knob(14, 19.500, N, 2),
  freehand: s("M4 16.500c2.500-7.500 5 1 7.500-3.500s2-8 5-7 .5 6.500 3.500 7", N, 5.500) + s("M4 16.500c2.500-7.500 5 1 7.500-3.500s2-8 5-7 .5 6.500 3.500 7", C, 2.500) + circ(4, 17, 2.500, N),
  circle: circ(12, 12, 9, C) + s("M12 12l6-6", N, 1.750) + dot(12, 12, 2, N) + knob(18.400, 5.600, N, 1.750),
  polygon: k(HEX, C) + [[12, 3], [19.800, 7.500], [19.800, 16.500], [12, 21], [4.200, 16.500], [4.200, 7.500]].map(([x, y]) => knob(x, y, N, 1.200)).join(""),
  offset: k("M3 3.500h18v17H3z", C) + k("M7.500 8h9v8h-9z", L) + s("M3.500 4 7.500 8M20.500 4l-4 4M3.500 20l4-4", N, 1.250) + knob(16.500, 16, R, 1.750),
  // a profile swept along a path
  followme: band("M6 17.500h5.500a6 6 0 0 0 6-6V3.500", 7.500, 4.500) + s("M13.750 3.500h7.500", N, 1.500) + k("M2.500 13h5v9h-5z", R),
  wall: k("M3 6.500 7.500 4l13.500 6.500-4.500 2.500z", L) + k("M16.500 13 21 10.500v8L16.500 21z", N) + k("M3 6.500 16.500 13v8L3 14.500z", C) + s("M3 10.500 16.500 17M9.500 9.700v4M6.200 12v4M13 15.300v4", N, 1.250),
  stairs: k("M3 21v-4.500h4.500V12H12V7.500h4.500V3H21v18z", C) + s("M3 16.500h5.200M7.500 12h5.200M12 7.500h5.200M16.500 3H21", N, 2.500).replace('"/>', '" stroke-linecap="butt"/>'),
  roof: k("M4.500 13.500H13V21H4.500z", L) + k("M13 13.500l6.500-2V18L13 21z", L) + k("M8.500 5.500 16.500 3l5.500 8.500-8 2.500z", C) + k("M2.500 14 8.500 5.500 14 14z", N),
  column: k("M7.500 7h9v10h-9z", C) + s("M10.500 8.500v7M13.500 8.500v7", N, 1.250) + solid("M5 3.500h14V7H5z", N, 1) + solid("M5 17h14v3.500H5z", N, 1),
};
