// node brand/tool-icons/build.mjs: writes one plain SVG per icon and set.
import { mkdirSync, writeFileSync } from "node:fs";
import { COLORS, SETS, svg } from "./icons.mjs";

for (const [dir, { icons }] of Object.entries(SETS)) {
  const out = new URL(`./${dir}/`, import.meta.url);
  mkdirSync(out, { recursive: true });
  for (const [id, inner] of Object.entries(icons)) {
    writeFileSync(new URL(`${id}.svg`, out), svg(inner.replace(/var\(--ic-(\w+)\)/g, (_, c) => COLORS.light[c])) + "\n");
  }
}
