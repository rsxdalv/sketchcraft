// node brand/tool-icons/pack.mjs [out-dir]
// An icon set SketchCraft can load (Skins → edit → Load icons): one SVG per
// tool, named after the tool, with the colors baked in, for light and dark themes.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SETS, svg, tidy } from "./icons.mjs";
import { fineSet, SOLID_COLORS } from "./fine-line.mjs";
import model from "./set-c-model.mjs";
import view from "./set-c-view.mjs";
import more from "./set-c-more.mjs";

const APP_ID = { eraser: "erase", pencil: "line", rectangle: "rect", push_pull: "push", paint_bucket: "paint", tape_measure: "tape", look_around: "lookaround" };
// not tools in the app, so it would skip them
const SKIP = new Set(["ai_render", "terrain", "place"]);

const solid = fineSet({ ...SETS.c.icons, ...tidy(model), ...tidy(view), ...tidy(more) });
const out = process.argv[2] ?? "sketchcraft-solid-icons";
rmSync(out, { recursive: true, force: true });
for (const theme of ["light", "dark"]) {
  mkdirSync(join(out, theme), { recursive: true });
  for (const [id, inner] of Object.entries(solid)) {
    if (SKIP.has(id)) continue;
    const file = svg(inner.replace(/var\(--ic-(\w+)\)/g, (_, c) => SOLID_COLORS[theme][c]), ' width="24" height="24"');
    writeFileSync(join(out, theme, `${APP_ID[id] ?? id}.svg`), file + "\n");
  }
}
