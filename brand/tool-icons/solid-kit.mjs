// Shared shapes for the Solid set: 24px grid, 1.5 outline, five colors.
export const [N, C, L, R, W] = ["navy", "cyan", "pale", "red", "white"].map((n) => `var(--ic-${n})`);
export const k = (d, fill = "none", w = 1.5) => `<path d="${d}" fill="${fill}" stroke="${N}" stroke-width="${w}"/>`;
export const s = (d, c = N, w = 1.5, dash) => `<path d="${d}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
export const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
export const circ = (x, y, r, fill = "none", w = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${N}" stroke-width="${w}"/>`;
export const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const n2 = (n) => +n.toFixed(2);
export const HAND = "M8 12.600V6.300a1.500 1.500 0 0 1 3 0V4.500a1.500 1.500 0 0 1 3 0v1.600a1.500 1.500 0 0 1 3 0V8.500a1.500 1.500 0 0 1 3 0v5.300c0 2-1 3.200-2 4.700H9.500L4.100 13.900a1.600 1.600 0 0 1 2.300-2.200z";
export const FINGERS = "M11 6.300v4.700M14 6.100v4.900M17 8.500v3";
export const CUFF = "M9.500 18.500H18v3H9.500z";
export const SOLE_L = "M7.800 3C9.600 3 10.700 4.700 10.600 7c-.1 2.100-.9 3-1 4.800H5.900C5.800 10 5 9.200 4.900 7 4.800 4.700 6 3 7.800 3z", HEEL_L = "M5.900 13.800h3.700v1.400a1.850 1.850 0 0 1-3.700 0z";
export const SOLE_R = "M16.200 7c1.800 0 3 1.700 2.900 4-.1 2.200-.9 3-1 4.800h-3.700c-.1-1.800-.9-2.700-1-4.800-.1-2.300 1-4 2.800-4z", HEEL_R = "M14.400 17.800h3.700v1.400a1.850 1.850 0 0 1-3.700 0z";
export const SPARK = (x, y, r) => { const i = r * 0.26; return `M${x} ${n2(y - r)}L${n2(x + i)} ${n2(y - i)} ${n2(x + r)} ${y} ${n2(x + i)} ${n2(y + i)} ${x} ${n2(y + r)} ${n2(x - i)} ${n2(y + i)} ${n2(x - r)} ${y} ${n2(x - i)} ${n2(y - i)}z`; };

/** solid shape whose corners are softened by a stroke of its own color */
export const solid = (d, c = N, w = 1.5) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="${w}"/>`;
/** solid square handle */
export const knob = (x, y, c = N, r = 1.25) => solid(`M${x - r} ${y - r}h${2 * r}v${2 * r}h${-2 * r}z`, c, 1);
