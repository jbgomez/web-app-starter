import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";
import { it, expect } from "vitest";
import sources from "../docs/ui-sources.json";
const read = (file: string) =>
  readFileSync(file, "utf8").replaceAll("\r\n", "\n");

it("ships the two complete, pinned reference sets with licenses", () => {
  expect(
    createHash("sha256").update(read("docs/ui-sources.json")).digest("hex"),
  ).toBe("9f87838adc7272825fdfbbd9d1d7cc79b5319da8359a208cafae8d095df068a6");
  expect(sources.map((s) => [s.target, Object.keys(s.files).length])).toEqual([
    [".agents/skills/design-engineering", 19],
    ["docs/web-platform", 9],
  ]);
  for (const source of sources) {
    expect(source.revision).toMatch(/^[0-9a-f]{40}$/);
    expect(source.files.LICENSE).toBeTruthy();
    for (const [name, digest] of Object.entries(source.files)) {
      const file =
        source.target +
        "/" +
        (name.startsWith(source.prefix)
          ? name.slice(source.prefix.length)
          : name);
      expect(
        createHash("sha256").update(read(file)).digest("hex"),
        file + ": restore the pinned file or review an upstream update",
      ).toBe(digest);
    }
  }
});
it("routes future agents to local instructions with working links", () => {
  for (const entry of ["GEMINI.md", "CLAUDE.md"])
    expect(read(entry)).toContain("AGENTS.md");
  for (const topic of [
    "docs/engineering.md",
    "docs/first-look.md",
    "docs/web-address.md",
    ".agents/skills/design-engineering/SKILL.md",
    "docs/web-platform/",
    "System",
    "Light",
    "Dark",
  ])
    expect(read("AGENTS.md")).toContain(topic);
  const docs = readdirSync("docs", { recursive: true, encoding: "utf8" }).map(
    (f) => "docs/" + f,
  );
  const top = readdirSync(".");
  for (const name of [
    ...top,
    ...docs,
    ".agents/skills/design-engineering/SKILL.md",
  ].filter((f) => f.endsWith(".md"))) {
    for (const [, target] of read(name).matchAll(
      /\]\(([^)#\s]+)(?:#[^)]*)?\)/g,
    )) {
      if (target && !target.includes(":"))
        expect(
          existsSync(resolve(dirname(name), target)),
          name + ": repair " + target,
        ).toBe(true);
    }
  }
});
