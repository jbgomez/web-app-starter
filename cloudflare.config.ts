import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "web-app-starter",
    compatibilityDate: "2026-12-17",
    entrypoint: "./worker/index.ts",
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api", "/api/*"],
    },
  },
});
