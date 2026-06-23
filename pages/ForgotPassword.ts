import { Page, Locator } from '@playwright/test';

export class ForgotPassword {

    private readonly page: Page;
    private readonly linkMyaccount: Locator;
    private readonly linkLogin: Locator;
    private readonly linkForgotPassword: Locator;
    private readonly txtBoxEmail: Locator;
    private readonly btnContinue: Locator;
    private readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.linkMyaccount = page.getByTitle('My Account');
        this.linkLogin = page.getByText('Login').first();
        this.linkForgotPassword = page.locator('#content a:has-text("Forgotten Password")').first();
        this.txtBoxEmail = page.locator('#input-email');
        this.btnContinue = page.locator('input[value="Continue"]');
        this.successMessage = page.locator('.alert-success');
    }

    async navigateToForgotPassword() {
        await this.linkMyaccount.click();
        await this.linkLogin.click();
        await this.linkForgotPassword.click();
    }

    async submitEmail(email: string) {
        await this.txtBoxEmail.fill(email);
        await this.btnContinue.click();
    }

    async forgotPassword(email: string) {
        await this.navigateToForgotPassword();
        await this.submitEmail(email);
    }

    async forgotPasswordSuccessMessage(): Promise<string | null> {
        return await this.successMessage.textContent();
    }

}
