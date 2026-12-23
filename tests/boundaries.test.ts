import { readFileSync, readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import ts from "typescript";
import { it, expect } from "vitest";

const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(
  config.config,
  ts.sys,
  process.cwd(),
);
const local = (file: string) =>
  relative(process.cwd(), file).replaceAll("\\", "/");

// Resolve each edge once, then walk the reachable graph with the rules of its root.
function inspect(files: Map<string, string>) {
  const host = {
    ...ts.sys,
    fileExists: (file: string) =>
      files.has(local(file)) || ts.sys.fileExists(file),
  };
  const graph = new Map<string, { deps: string[]; apis: Set<string> }>();
  for (const [name, text] of files) {
    const source = ts.createSourceFile(
      name,
      text,
      ts.ScriptTarget.Latest,
      true,
    );
    const deps: string[] = [];
    const apis = new Set<string>();
    function visit(node: ts.Node) {
      const spec =
        ts.isImportDeclaration(node) || ts.isExportDeclaration(node)
          ? node.moduleSpecifier
          : ts.isCallExpression(node) &&
              (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                node.expression.getText() === "require")
            ? node.arguments[0]
            : ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)
              ? node.argument.literal
              : undefined;
      if (spec && ts.isStringLiteralLike(spec)) {
        const id = spec.text.split("?")[0]!;
        const file = ts.resolveModuleName(
          id,
          resolve(name),
          options,
          host,
        ).resolvedModule;
        deps.push(
          file && !file.isExternalLibraryImport
            ? local(file.resolvedFileName)
            : id,
        );
      }
      if (ts.isIdentifier(node)) apis.add(node.text);
      ts.forEachChild(node, visit);
    }
    visit(source);
    graph.set(name, { deps, apis });
  }
  for (const root of files.keys()) {
    const browser = /^(src|public|shared)\//.test(root);
    const primitive = root.startsWith("src/components/ui/");
    const domain = /(?:^|\/)domain(?:\.|\/)/.test(root);
    const seen = new Set<string>();
    function walk(name: string, path: string[]) {
      if (seen.has(name)) return;
      seen.add(name);
      const chain = [...path, name];
      const fail = (reason: string) => {
        throw new Error(chain.join(" → ") + ": " + reason);
      };
      if (
        browser &&
        /^(worker\/|node:|cloudflare:|cf\/|(?:\.\.\/)+worker\/)/.test(name)
      )
        fail("keep server code behind the API");
      if (
        primitive &&
        /^(src\/features\/|axios$|ky$|swr$|@tanstack\/react-query)/.test(name)
      )
        fail("move requests and feature code outside primitives");
      const mod = graph.get(name);
      if (domain && (!mod || /\.(?:jsx|tsx)$/.test(name)))
        fail("keep domain policy in plain local modules");
      if (!mod) return;
      if (domain || primitive) {
        for (const api of [
          "fetch",
          "XMLHttpRequest",
          "WebSocket",
          "EventSource",
          ...(domain
            ? [
                "window",
                "document",
                "navigator",
                "localStorage",
                "location",
                "sessionStorage",
              ]
            : []),
        ]) {
          if (mod.apis.has(api))
            fail("inject data instead of accessing " + api);
        }
      }
      for (const dep of mod.deps) walk(dep, chain);
    }
    walk(root, []);
  }
}
it("keeps browser, domain and primitive dependencies separate", () => {
  const files = new Map<string, string>();
  for (const dir of ["src", "shared", "public", "worker"]) {
    for (const file of readdirSync(dir, {
      recursive: true,
      encoding: "utf8",
    })) {
      const name = dir + "/" + file.replaceAll("\\", "/");
      if (/\.[cm]?[jt]sx?$/.test(file))
        files.set(name, readFileSync(name, "utf8"));
    }
  }
  inspect(files);
});
it("follows aliases, lazy imports and a re-export through a barrel", () => {
  const fixtures = (target: string) =>
    new Map([
      ["src/view.ts", 'import("@/barrel")'],
      ["src/barrel.ts", 'export * from "' + target + '"'],
      ["worker/private.ts", "export const x=0"],
      ["shared/demo.ts", "export const x=1"],
    ]);
  expect(() => inspect(fixtures("../shared/demo"))).not.toThrow();
  expect(() => inspect(fixtures("../worker/private"))).toThrow(
    /view.ts → src\/barrel.ts → worker\/private.ts/,
  );
  expect(() => inspect(new Map([["src/domain.ts", 'import "react"']]))).toThrow(
    /domain/,
  );
  expect(() =>
    inspect(new Map([["src/components/ui/field.ts", "fetch('/')"]])),
  ).toThrow(/inject/);
});
