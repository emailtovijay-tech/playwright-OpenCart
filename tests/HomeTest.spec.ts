import { test, expect } from "@playwright/test";
import { TestConfig } from "../test.config";
import { Homepagescreen } from "../pages/Homepage";

let hp: Homepagescreen;

test.beforeEach("Launch URL and Create Objects", async ({ page }) => {

    let config = new TestConfig();
    hp = new Homepagescreen(page);
    await page.goto(config.appurl);

});

test.afterEach("Closing page", async ({ page }) => {
    await page.close();
})


test("Verify Home Page @regression", async ({ page }) => {

    let Homepagetitle = await hp.isHomepageexist();
    expect(Homepagetitle).toBe(true);

});

test("Verify Register Page @sanity", async ({ page }) => {

    await hp.clickMyaccount();
    const registerPageText = await hp.clickRegister();
    expect(registerPageText).toContain("Register Account");
});

test("Verify Login Page @sanity", async ({ page }) => {

    const loginPageText = await hp.clickLogin();
    expect(loginPageText).toContain("Returning Customer");
});



