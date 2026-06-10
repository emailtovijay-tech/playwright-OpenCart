import { Page, Locator } from '@playwright/test';

export class Homepagescreen {

    // Page
    private readonly page: Page;

    // Locators
 
    private readonly linkMyaccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly registerAccountLabel: Locator;
    private readonly returningUserLabel: Locator;

    //Constructor

    constructor(page: Page) {

        this.page = page;
        this.linkMyaccount = page.getByTitle("My Account");
        this.linkRegister = page.locator('a:has-text("Register")').first();
        this.linkLogin = page.getByText("Login").first();
        this.registerAccountLabel = page.locator('h1:has-text("Register Account")');
        this.returningUserLabel = page.locator('h2:has-text("Returning Customer")')

    }

    // Action Method of each Locator

    async isHomepageexist() {

        let Title = await this.page.title();

        if (Title) {
            return true;
        }

        return false;

    }

    async clickMyaccount() {

        try {
            await this.linkMyaccount.click();
        }
        catch (error) {
            console.log(`Exception occurred while clicking 'My Accont': ${error}`);
            throw error;

        }

    }

    async clickRegister(): Promise<string | null> {

        try {
            await this.linkRegister.click();
            let RegisterAccountPage = await this.registerAccountLabel.textContent();
            return RegisterAccountPage;

        }
        catch (error) {
            console.log(`Exception occured while clicking 'Register link': ${error}`);
            throw error;
        }

    }

    async clickLogin(): Promise<string | null> {

        try {
            await this.linkMyaccount.click();
            await this.linkLogin.click();
            let LoginPage = await this.returningUserLabel.textContent();
            console.log("Login page Text : " + LoginPage);
            return LoginPage;
        }
        catch (error) {
            console.log(`Exception occured while clicking 'Login link': ${error}`);
            throw error;
        }

    }



}
