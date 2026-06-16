import { Page, Locator } from "@playwright/test";

export class Login {

    // Variables
    private readonly page: Page;
    private readonly linkMyaccount: Locator
    private readonly linkLogin: Locator;
    private readonly textboxEmail: Locator;
    private readonly textBoxPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly linkChangePassword: Locator;
    private readonly warningMessage:Locator;

    // Constructor

    constructor(page: Page) {
        this.page = page;
        this.linkMyaccount = page.getByTitle("My Account");
        this.linkLogin = page.getByText("Login").first();
        this.textboxEmail = page.locator("#input-email");
        this.textBoxPassword = page.locator("#input-password");
        this.btnLogin = page.locator("input[type=submit]");
        this.linkChangePassword = page.getByRole('link', { name: 'Change your password' });
        this.warningMessage = page.locator(".alert-danger");
    }

    // Action method of each locator

    async login(email: string, password: string) {
        await this.linkMyaccount.click();
        await this.linkLogin.click()
        await this.textboxEmail.clear();
        await this.textboxEmail.fill(email);
        await this.textBoxPassword.fill(password);
        await this.btnLogin.click();

    }

    async loginConfirmation(): Promise<string | null> {
        return (await this.linkChangePassword.textContent())
    }

    async invalidLoginwarning(): Promise<string | null> 
    {
        return (await this.warningMessage.textContent())

    }






}