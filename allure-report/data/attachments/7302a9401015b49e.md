# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepage.spec.ts >> Verify Search Page
- Location: tests\homepage.spec.ts:42:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Search - mac"
Received string:    "Search - Mac"
```

# Test source

```ts
  1  | import {test, expect } from "@playwright/test";
  2  | import { TestConfig } from "../test.config";
  3  | import {Homepagescreen} from "../pages/Homepage";
  4  | 
  5  | let hp:Homepagescreen;
  6  | 
  7  | test.beforeEach("Launch URL and Create Objects", async ({page})=>
  8  | {
  9  | 
  10 | let config = new TestConfig();
  11 | hp = new Homepagescreen(page);
  12 | await page.goto(config.appurl);
  13 | 
  14 | });
  15 | 
  16 | test.afterEach ("Closing page", async({page})=>
  17 | {
  18 |    await page.close();
  19 | })
  20 | 
  21 | 
  22 | test("Verify Home Page", async({page})=>{
  23 | 
  24 | let Homepagetitle = await hp.isHomepageexist();
  25 | expect(Homepagetitle).toBe(true);
  26 | 
  27 | });
  28 | 
  29 | test("Verify Register Page", async ({ page }) => {
  30 | 
  31 |     await hp.clickMyaccount();
  32 |     const registerPageText = await hp.clickRegister();
  33 |     expect(registerPageText).toContain("Register Account");
  34 | });
  35 | 
  36 | test("Verify Login Page", async ({ page }) => {
  37 | 
  38 |     const loginPageText = await hp.clickLogin();
  39 |     expect(loginPageText).toContain("Returning Customer");
  40 | });
  41 | 
  42 | test("Verify Search Page", async ({ page }) => {
  43 | 
  44 |     await hp.enterProductName("Mac");
  45 |     const SearchpageText = await hp.clickSearchIcon();
> 46 |     expect(SearchpageText).toContain("Search - mac");
     |                            ^ Error: expect(received).toContain(expected) // indexOf
  47 |     await page.waitForTimeout(5000);
  48 | 
  49 | });
  50 | 
  51 | 
  52 | 
  53 | 
```