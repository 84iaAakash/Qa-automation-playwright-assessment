import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
   reporter: 'html',
    screenshot: 'only-on-failure', 
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});

