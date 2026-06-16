import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { Login } from '../pages/Loginpage';
import fs from 'fs';
let jsonpath = "data/TestData_json.json";
let loginData: any = JSON.parse(fs.readFileSync(jsonpath, 'utf-8'));

for (let data of loginData) {

    test(`Login Test - ${data.email}`, async ({ page }) => {

        let config = new TestConfig()
        let login = new Login(page);
        await page.goto(config.appurl);

        await login.login(data.email, data.password);


        if (data.validity === "valid") {
            await expect(page.getByText("Change your password")).toBeVisible();
        }
        else {
            let warning = await login.invalidLoginwarning();

            expect(warning).toMatch(/No match for E-Mail Address and\/or Password|exceeded allowed number of login attempts/);
        }


    });

}