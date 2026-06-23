import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { ForgotPassword } from '../pages/ForgotPassword';


test('Verify Forgot Password functionality', async ({ page }) => {
    const config = new TestConfig();
    const forgotPassword = new ForgotPassword(page);

    await page.goto(config.appurl);
    await forgotPassword.forgotPassword(config.email);

    const successMessage = await forgotPassword.forgotPasswordSuccessMessage();
    expect(successMessage).toContain('An email with a confirmation link has been sent your email address.');
});
