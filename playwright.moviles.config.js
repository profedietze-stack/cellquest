// La misma suite emulando Android (Chromium) e iOS (WebKit): npm run e2e:moviles
const { devices } = require('@playwright/test');
const base = require('./playwright.config.js');
module.exports = {
  ...base,
  timeout: 150000,
  workers: 2,
  retries: 1,
  projects: [
    { name: 'android-pixel7', use: { ...devices['Pixel 7'] } },
    { name: 'ios-iphone13', use: { ...devices['iPhone 13'] } },
    { name: 'ios-ipad', use: { ...devices['iPad (gen 7)'] } },
  ],
};
