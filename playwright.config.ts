import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: [["list"]],
  expect: { timeout: process.env.SHOTS ? 20_000 : 5_000 },
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: { command: `npx next start -p ${PORT}`, port: PORT, reuseExistingServer: true },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], browserName: "chromium" } },
    { name: "desktop", use: { viewport: { width: 1280, height: 860 } } },
  ],
});
