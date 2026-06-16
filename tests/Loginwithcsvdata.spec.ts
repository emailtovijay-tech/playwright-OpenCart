import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { Login } from '../pages/Loginpage';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

let csvpath = "data/TestData_csv.csv";
let filecontent = fs.readFileSync(csvpath, 'utf-8');
let loginData: any = parse(filecontent, { columns: true, skip_empty_lines: true });

for (let data of loginData) {

    test(`Verify login with ${data.email}`, async ({ page }) => {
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