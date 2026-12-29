import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",

  use: {
    trace: "on-first-retry",
    launchOptions: { slowMo: 1000 },
  },

  projects: [
    { 
      name: "setup", testMatch: /.*\.setup\.ts/, 
      use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:5173" }
    },
    {
      name: "api",
      testDir: "./tests/api",
      use: { baseURL: "http://localhost:3333"},
    },
    {
      name: "chromium",
      dependencies: ['setup'],
      testDir: "./tests/e2e",
      use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:5173", storageState: 'playwright/.auth/usuario.json' },
    },
    {
      name: "firefox",
      dependencies: ['setup'],
      testDir: "./tests/e2e",
      use: { ...devices["Desktop Firefox"], baseURL: "http://localhost:5173", storageState: 'playwright/.auth/usuario.json' },
    },
    {
      name: "webkit",
      dependencies: ['setup'],
      testDir: "./tests/e2e",
      use: { ...devices["Desktop Safari"], baseURL: "http://localhost:5173", storageState: 'playwright/.auth/usuario.json' },
    },
  ],
});
