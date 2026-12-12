import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:3000', ...devices['Pixel 7'], launchOptions: { executablePath: process.env.CHROME_PATH || undefined } },
  webServer: { command: 'npm start', url: 'http://localhost:3000', env: { ALLOW_MEMORY_STORE: '1', SUPABASE_URL: '', SUPABASE_SERVICE_ROLE_KEY: '' } },
});
