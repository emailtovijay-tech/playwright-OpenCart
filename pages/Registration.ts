
import { Page, Locator } from '@playwright/test';

export class Register {

    private readonly page: Page;

    // Loactors
    private readonly linkMyaccount: Locator;
    private readonly linkRegister: Locator;
    private readonly txtBoxFname: Locator;
    private readonly txtBoxLname: Locator;
    private readonly txtBoxEmail: Locator;
    private readonly txtBoxTelephone: Locator;
    private readonly txtBoxPassword: Locator;
    private readonly txtBoxCnfPassword: Locator;
    private readonly chkBoxPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly msgAccountRegister: Locator;
    private readonly linkLogout: Locator;
    private readonly msglogout: Locator;

    // Constructor

    constructor(page: Page) {
        this.page = page;
        this.linkMyaccount = page.getByTitle("My Account");
        this.linkRegister = page.locator('a:has-text("Register")').first();
        this.txtBoxFname = page.locator("#input-firstname");
        this.txtBoxLname = page.locator("#input-lastname");
        this.txtBoxEmail = page.locator('input[name="email"]');
        this.txtBoxTelephone = page.getByPlaceholder("Telephone");
        this.txtBoxPassword = page.locator("#input-password");
        this.txtBoxCnfPassword = page.locator('input[name = "confirm"]');
        this.chkBoxPrivacyPolicy = page.locator('input[name = "agree"]');
        this.btnContinue = page.locator('input[value = "Continue"]');
        this.msgAccountRegister = page.getByText("Congratulations! Your new account has been successfully created!");
        this.linkLogout = page.getByText('Logout').first();
        this.msglogout = page.getByRole('heading', { name: 'Account Logout' });

    }

    //Action method of each locator

    async clickMyAccount() {
        await this.linkMyaccount.click();
    }

    async clickRegister() {
        await this.linkRegister.click();
    }

    async enterFirstName(fname: string) {
        await this.txtBoxFname.fill(fname);
    }

    async enterLastName(lname: string) {
        await this.txtBoxLname.fill(lname);
    }

    async enterEmail(email: string) {
        await this.txtBoxEmail.fill(email);
    }

    async enterPassword(password: string) {
        await this.txtBoxPassword.fill(password);
    }

    async enterConfirmPassword(cnfpassword: string) {
        await this.txtBoxCnfPassword.fill(cnfpassword);
    }

    async enterTelephone(telephone: string) {
        await this.txtBoxTelephone.fill(telephone);
    }

    async checkPrivacyPolicy() {
        await this.chkBoxPrivacyPolicy.check();
    }

    async clickContinueButton() {
        await this.btnContinue.click();
    }

    async registerAccount(fname: string, lname: string, email: string, telephone: string, password: string, cnfpassword: string) {
        await this.linkMyaccount.click();
        await this.linkRegister.click();
        await this.txtBoxFname.fill(fname);
        await this.txtBoxLname.fill(lname);
        await this.txtBoxEmail.fill(email);
        await this.txtBoxTelephone.fill(telephone);
        await this.txtBoxPassword.fill(password);
        await this.txtBoxCnfPassword.fill(cnfpassword);
        await this.chkBoxPrivacyPolicy.check();
        await this.btnContinue.click();
    }

    async clickLogoutlink() {
        await this.linkLogout.click();
    }

    async accountconfirmMsg(): Promise<string | null> {
        return (await this.msgAccountRegister.textContent());
    }

    async logoutMsg(): Promise<string | null> {
        return (await this.msglogout.textContent())
    }


}
