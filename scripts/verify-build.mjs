import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = ".cloudflare/output/v1/workers/default/assets";
const files = readdirSync(root, { recursive: true, encoding: "utf8" });
for (const file of files) {
  if (
    /(^|[/\\])(?:\.agents|docs|tests?|e2e|src|worker|gallery)(?:[/\\]|$)|\.(?:md|ts|tsx|map)$|ui-sources\.json/i.test(
      file,
    ) &&
    !/^\.vite[/\\]license\.md$/.test(file)
  ) {
    throw new Error(
      "Remove private or development files from public assets: " + file,
    );
  }
  if (
    /\.(?:html|js|css)$/.test(file) &&
    /Primitive workshop|skills\/design-engineering|docs\/web-platform/.test(
      readFileSync(join(root, file), "utf8"),
    )
  )
    throw new Error("Development content bundled in " + file);
}
if (!files.includes("index.html") || !files.includes("appearance.js"))
  throw new Error("Expected the application and appearance initializer");
