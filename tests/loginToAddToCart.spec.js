const { test, expect } = require('@playwright/test');
const { only } = require('node:test');

test('Login to add to cart', async ({ page }) => {
    const email = "amanverma930@gmail.com"
    const password = "12345678@Qa"
    const productName = "ZARA COAT 3"

    const product = page.locator('.card-body')
    const emailLocator = page.locator('#userEmail')
    const passwordLocator = page.locator("#userPassword")

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await emailLocator.fill(email);
    await passwordLocator.fill(password);
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');

    // const text = await page.locator('.blinkingText')
    // await expect(text).toHaveAttribute('class',"blinkingText");

    await page.locator('.card-body b')
    const title = await page.locator('.card-body b').first().waitFor();
    console.log(title);
    const count = await product.count();
    for (let i = 0; i < count; ++i) {

        if (await product.nth(i).locator('b').textContent() === productName) {
            await product.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator('div li').first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')");
    expect(bool).toBeTruthy();
    //  await page.goBack();
    await page.locator("text =Checkout").click();

    await page.locator('.text-validated').first(1).fill('4542 9931 9292 3333');
    const dropdown = await page.locator('.field.small select')
    await dropdown.first(1).selectOption('06');
    await dropdown.nth(1).selectOption('18');
    await page.locator('.field.small input').nth(0).fill('777');
    await page.locator('.field.small input').nth(1).fill('sulabh chauhan');

    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown2 = page.locator(".ta-results");
    await dropdown2.waitFor();
    const optionCount = await dropdown2.locator("button").count();
    for (let i = 0; i < optionCount; ++i) {
        const text = await dropdown2.locator("button").nth(i).textContent();
        if (text === " India") {
            await dropdown2.locator("button").nth(i).click();
            break;
        }

    }
    await page.locator('.action__submit').click();
    await page.locator('.fa-sign-out').click();
    await page.pause();




});