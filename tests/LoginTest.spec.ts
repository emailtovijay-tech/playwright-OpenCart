import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { Login } from '../pages/Loginpage';
import { faker } from '@faker-js/faker';
import { Register } from '../pages/Registration';


test("Verify Login functionality with provided credentials in Testconfig without regsitration", async ({ page }) => {

    let config = new TestConfig();
    let login = new Login(page);
    await page.goto(config.appurl);
    await login.login(config.email, config.password);
    let changepasswordlinktext = await login.loginConfirmation();
    expect(changepasswordlinktext).toContain("Change your password");

    await page.waitForTimeout(5000);

});

test("Verify Login with same credential after register", async ({ page }) => {
    let config = new TestConfig();
    let register = new Register(page);
    let login = new Login(page);

    await page.goto(config.appurl);
    let email = faker.internet.email();
    let password = faker.internet.password();
    await register.registerAccount(faker.person.firstName(), faker.person.lastName(), email, faker.phone.number(), password, password);
    let confirmmsg = await register.accountconfirmMsg();
    expect(confirmmsg).toContain("Congratulations! Your new account has been successfully created!");
    await register.clickMyAccount();
    await register.clickLogoutlink();
    let logoutconfirmmsg = await register.logoutMsg();
    expect(logoutconfirmmsg).toContain("Account Logout");
    await login.login(email, password);
    let changepasswordlinktext = await login.loginConfirmation();
    expect(changepasswordlinktext).toContain("Change your password");
    await page.waitForTimeout(5000);


});

