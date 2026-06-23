const { test, expect } = require('@playwright/test');
const { sign } = require('node:crypto');
import { LoginPage } from './Loginpractice';
import { Dashboard } from './DashboardPractice';


let username = "standard_user";
let password = "secret_sauce";
let productName = "Sauce Labs Bolt T-Shirt";
let name = "sulabh";
let lastname = "chauhan";
let postalcode = "246722";
let logoutText = "Logout";

test("dashboard page verify page", async({page})=>{

    const loginPage = new LoginPage(page);

    const dashboard = new Dashboard(page);

    await loginPage.webLinkOpen();
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle');
    
    await dashboard.getTitles()
});

test("verfy add to card one item", async({page})=>{

    const loginPage = new LoginPage(page);

    const dashboard = new Dashboard(page);

    await loginPage.webLinkOpen();
    await loginPage.login(username, password);

    await page.waitForLoadState('networkidle');
    
    await dashboard.addToCart(productName);
    await dashboard.clickOnCartIcon();
    const productTitle = await page.locator(".inventory_item_name").textContent();
    console.log(productTitle);

    await dashboard.errorValidationDas(productTitle);
    await dashboard.ClickCheckOutButton();
    
    await dashboard.userDetail(name,lastname,postalcode);
    await page.locator("[value='Continue']").click();
    await page.locator("#finish").click();
    const finalText = await page.locator("[data-test='complete-header']").textContent();
    console.log(finalText);
    await page.locator('[data-test="back-to-products"]').click();
    await loginPage.logout(logoutText);
    
});

test.only("verfy dropdown", async({page})=>{
    const loginPage = new LoginPage(page);

    const dashboard = new Dashboard(page);

    await loginPage.webLinkOpen();
    await loginPage.login(username, password);

    await dashboard.dropDownSelection('lohi')
    await dashboard.getAllPrices();

});