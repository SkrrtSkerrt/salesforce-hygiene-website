import { defineConfig } from "@playwright/test";

const pagesPath =
  process.env.GITHUB_PAGES === "true" ? "/salesforce-hygiene-website/" : "/";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  fullyParallel: false,
  expect: {
    timeout: 5_000,
  },
  use: {
    baseURL: "http://127.0.0.1:4321",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4321",
    url: `http://127.0.0.1:4321${pagesPath}`,
    reuseExistingServer: false,
    stdout: "pipe",
    stderr: "pipe",
  },
});
