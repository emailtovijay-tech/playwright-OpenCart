import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { Login } from '../pages/Loginpage';
import * as XLSX from 'xlsx';

let xlspath = "data/TestData_excel.xlsx";

let workbook = XLSX.readFile(xlspath);
let sheetname = workbook.SheetNames[0];
let worksheet = workbook.Sheets[sheetname];

let loginData: any = XLSX.utils.sheet_to_json(worksheet);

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