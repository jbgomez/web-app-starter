import { readFileSync, readdirSync } from "node:fs";
import { it, expect } from "vitest";
const tokens = readFileSync("src/styles/tokens.css", "utf8");
const required =
  "background foreground card card-foreground muted muted-foreground primary primary-foreground primary-hover primary-active success success-foreground destructive destructive-foreground ring border input".split(
    " ",
  );

function validate(css: string) {
  const vars = new Map(
    Array.from(css.matchAll(/--([\w-]+):\s*([^;]+);/g), (m) => [m[1]!, m[2]!]),
  );
  function resolve(name: string, parents: string[] = []): string {
    const value = vars.get(name);
    if (!value || parents.includes(name))
      throw new Error(
        "src/styles/tokens.css: define --" + name + " without cycles",
      );
    return value.replace(/var\(--([\w-]+)\)/g, (_, ref: string) =>
      resolve(ref, [...parents, name]),
    );
  }
  for (const role of required) {
    if (
      !/^light-dark\(\s*#[a-f0-9]{6}\s*,\s*#[a-f0-9]{6}\s*\)$/i.test(
        resolve(role),
      )
    )
      throw new Error("src/styles/tokens.css: pair both colors for --" + role);
  }
  return resolve;
}

const fixed =
  /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\s*\(|\b(?:bg|text|border|ring|shadow|outline|fill|stroke|from|via|to|accent|decoration|divide|placeholder|caret|outline-offset)(?:-[xytrblse])?-(?:black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+)\b/i;
it("resolves both palettes and rejects a missing role", () => {
  validate(tokens);
  expect(() => validate(tokens.replace("--ring:", "--lost:"))).toThrow(/ring/);
  expect(() => validate(tokens.replace("--coral:", "--lost:"))).toThrow(
    /coral/,
  );
});
it("keeps authored colors in tokens.css", () => {
  for (const example of [
    "#baf",
    "rgb(0 0 0)",
    "hsl(1 2% 3%)",
    "oklch(0 0 0)",
    "dark:hover:bg-rose-600",
    "text-white",
  ])
    expect(example).toMatch(fixed);
  for (const dir of ["src", "public"]) {
    for (const file of readdirSync(dir, {
      recursive: true,
      encoding: "utf8",
    })) {
      if (
        !/\.(?:[jt]sx?|css|svg)$/.test(file) ||
        file.replaceAll("\\", "/") === "styles/tokens.css"
      )
        continue;
      expect(
        readFileSync(dir + "/" + file, "utf8"),
        file + ": use semantic colors from tokens.css",
      ).not.toMatch(fixed);
    }
  }
});

// WCAG relative luminance for the opaque sRGB roles in tokens.css.
function luminance(hex: string) {
  const channels = [1, 3, 5].map(
    (offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const linear = channels.map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}
it("maintains contrast of text, focus, selection and controls", () => {
  const resolve = validate(tokens);
  for (const mode of [0, 1]) {
    function check(fg: string, bg: string, min = 4.5) {
      const values = [fg, bg].map((role) =>
        luminance(resolve(role).match(/#[a-f0-9]{6}/gi)![mode]!),
      );
      const ratio = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
      expect(
        ratio,
        fg + " on " + bg + " in " + (mode ? "dark" : "light"),
      ).toBeGreaterThanOrEqual(min);
    }
    for (const bg of ["background", "card"]) {
      for (const fg of ["foreground", "muted-foreground", "primary"])
        check(fg, bg);
      for (const fg of ["border", "ring"]) check(fg, bg, 3);
    }
    for (const bg of ["primary", "primary-hover", "primary-active"])
      check("primary-foreground", bg);
    for (const role of ["card", "success", "destructive", "muted"])
      check(role + "-foreground", role);
  }
});
