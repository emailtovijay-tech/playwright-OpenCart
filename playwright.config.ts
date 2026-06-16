import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 20 * 1000,
  testDir: './tests',
  fullyParallel: true,
  // retries: process.env.CI ? 2 : 0,
  //retries: 2,
  //  workers: process.env.CI ? 1 : undefined,
  workers: 1,
  reporter: [
    ['html'],
    ['allure-playwright'],
   ['dot'],
   ['list']
  ],

  use:
  {

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
    viewport: { width: 1200, height: 720 },
    ignoreHTTPSErrors: true,
    permissions: ['geolocation'],
    baseURL:'https://restful-booker.herokuapp.com'

  },

  //grep: /@regression/,
  //grep: /@sanity/,

  projects:
    [
      {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'] }
      },

      /*{ 
      
        name: 'firefox', 
        use: { ...devices['Desktop Firefox'] }, 
      }, 
    
      { 
        name: 'webkit', 
        use: { ...devices['Desktop Safari'] }, 
      } */

    ],

});