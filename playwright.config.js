const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 45000,
  use: {
    baseURL: process.env.APP_URL || 'https://www.saucedemo.com',
    headless: true,
    screenshot: 'only-on-failure',
  },
});