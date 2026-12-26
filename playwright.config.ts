import { defineConfig, devices } from '@playwright/test';

const PORTA = 4331;

export default defineConfig({
  testDir: 'tests/navegador',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORTA}`,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: 'computador', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npx astro preview --ignore-lock --port ${PORTA}`,
    port: PORTA,
    reuseExistingServer: !process.env.CI,
  },
});
