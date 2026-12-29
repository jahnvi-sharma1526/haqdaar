import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

// The normal themes should not gain a border: only forced-colours mode needs one.
const forcedColors = css.match(/@media\s*\(forced-colors:\s*active\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/)?.[1] ?? "";

it("outlines primary actions when background colours are forced", () => {
  expect(forcedColors).toMatch(/\.btn-primary\s*\{[^}]*border:\s*1px solid currentColor;/);
});

it("keeps the progress track and filled portion visible in forced-colours mode", () => {
  expect(forcedColors).toMatch(/\[role="progressbar"\]\s*\{[^}]*border:\s*1px solid CanvasText;/);
  const fill = forcedColors.match(/\[role="progressbar"\]\s*>\s*div\s*\{([^}]*)\}/)?.[1] ?? "";
  expect(fill).toMatch(/background:\s*Highlight;/);
  expect(fill).toMatch(/forced-color-adjust:\s*none;/);
});
