import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "e2e",
  reporter: "list",
  use: {
    baseURL,
    locale: "en-US",
    colorScheme: "light",
    launchOptions: { chromiumSandbox: true },
  },
  webServer: {
    command: "bun run preview --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL + "/api/health",
    reuseExistingServer: false,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
    {
      name: "phone",
      use: {
        viewport: { width: 360, height: 800 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: "reduce",
      },
    },
  ],
});
