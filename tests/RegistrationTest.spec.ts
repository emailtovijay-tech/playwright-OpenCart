import { Page, test, expect } from '@playwright/test'
import { TestConfig } from '../test.config'
import { Register } from '../pages/Registration'
import { faker, Faker } from '@faker-js/faker'


test("Verify Registration page", async ({ page }) => {

    let config = new TestConfig()
    let reg = new Register(page);
    await page.goto(config.appurl);
    await reg.clickMyAccount();
    await reg.clickRegister();
    await reg.enterFirstName(faker.person.firstName());
    await reg.enterLastName(faker.person.lastName());
    let email = faker.internet.email();
    await reg.enterEmail(email);
    await reg.enterTelephone(faker.phone.number());
    let pwd = faker.internet.password()
    await reg.enterPassword(pwd);
    await reg.enterConfirmPassword(pwd);
    await reg.checkPrivacyPolicy();
    await reg.clickContinueButton();
    let confirmmsg = await reg.accountconfirmMsg();
    expect(confirmmsg).toContain("Congratulations! Your new account has been successfully created!");
    await reg.clickMyAccount();
    await reg.clickLogoutlink();
    let logoutconfirmmsg = await reg.logoutMsg();
    expect(logoutconfirmmsg).toContain("Account Logout");
    await page.waitForTimeout(5000);


    /*
    let email = faker.internet.email();
    let pwd = faker.internet.password()
    await reg.registerAccount(faker.person.firstName(), faker.person.lastName(), email, faker.phone.number(), pwd, pwd);
    let confirmmsg = await reg.accountconfirmMsg();
    expect(confirmmsg).toContain("Congratulations! Your new account has been successfully created!");
    await reg.clickMyAccount();
    await reg.clickLogoutlink();
    let logoutconfirmmsg =  await reg.logoutMsg();
    expect(logoutconfirmmsg).toContain("Account Logout");
    await page.waitForTimeout(5000); */


});