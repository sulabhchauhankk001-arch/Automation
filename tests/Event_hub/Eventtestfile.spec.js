const { test, expect } = require('@playwright/test');
const { RegistrationPage } = require('./eventHubLogin');
const loginData = require('../../testData/test-data');
const testData = require('../../testData/test-data');
const { login, Login } = require('./Login');
const { gettoken } = require('../../API/authToken');


test.describe('test suit', () => {
    let login;
    let loginByData;

    test.beforeEach(async ({ page }) => {
        login = new RegistrationPage(page);
        loginByData = new Login(page);

        await login.Navigate();
    });

    test("Register feature is visible", async ({ page }) => {
        const registrationButton = page.getByRole('link', { name: 'Register' });
        await expect(registrationButton).toBeVisible();

    });

    test("Register User button should be click", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        await expect(page).toHaveURL(/register/);

    });

    test("verify the place holder email ", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        const placeholder = await page.locator("input").first().getAttribute("placeholder");
        expect(placeholder).toBe("you@email.com");

    });

    test("verify the place holder password ", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        const placeholder = await page.locator("input").nth(1).getAttribute("placeholder");
        console.log(placeholder);
        expect(placeholder).toBe("Min 8 chars, uppercase, number & symbol");

    });

    test("verify the place holder confirm password", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        const placeholder = await page.locator("input").nth(2).getAttribute("placeholder");
        expect(placeholder).toBe("Repeat your password");
    });

    test("verify the while click on the gegistration page of Sign in", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        const signButton = page.getByRole('link', { name: 'Sign in' });
        await expect(signButton).toBeVisible();
        await page.locator('[href="/login"]').click();
        expect(page).toHaveURL(/login/);
    });

    test("verify user registerd not match confirm password", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        await login.Registration(testData.email, testData.password, testData.invalidPassword);
        const notMatchPassword = await page.locator("p.mt-1.text-xs.text-red-600");
        await expect(notMatchPassword).toHaveText("Passwords do not match");

    });

    test("Create account of the user", async ({ page }) => {
        await page.locator('[href="/register"]').click();
        await login.Registration(testData.email, testData.password, testData.confirmPassword);
        const errorLocator = page.locator("p.text-sm.font-medium.flex-1.leading-snug");
        try {
            await errorLocator.waitFor({ state: "visible", timeout: 3000 });
            await expect(errorLocator).toHaveText("Email already registered");
            console.log("Email already registered");
        } catch {
            console.log("Registration Successful");
            await page.locator('#logout-btn').click();
        }
    });

    test("verify login check blank email check error message", async ({ page }) => {
        await loginByData.LoginData(testData.blankEmail, testData.password);
        const errorMessage = page.locator('p.mt-1.text-xs.text-red-600');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText("Enter a valid email");

    });

    test("verify login check blank password error message", async ({ page }) => {
        await loginByData.LoginData(testData.email, testData.blankPassword);
        const errorMessage = page.locator('p.mt-1.text-xs.text-red-600');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText("Password must be at least 6 characters");

    });

    test("verify login check both blank value and verify errormessage", async ({ page }) => {
        await loginByData.LoginData(testData.blankEmail, testData.blankPassword);
        await expect(page.getByText("Enter a valid email")).toBeVisible();
        await expect(page.getByText("Password must be at least 6 characters")).toBeVisible();

    });

    test("verify both value is correct", async ({ page }) => {
        await loginByData.LoginData(testData.email, testData.password);


    });

    test("Print Token", async () => {

        const token = await gettoken(
            testData.email, testData.password
        );

        console.log("Token =>", token);

    });



});

test("test verify the user",async({page})=>{
    
    

});