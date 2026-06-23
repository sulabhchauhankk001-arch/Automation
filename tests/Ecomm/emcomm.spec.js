const { test, expect } = require('@playwright/test');
const { sign } = require('node:crypto');

const { Register } = require('./ecomm');
const { register } = require('node:module');

const random = Math.floor(Math.random()*100000);
let name = "Aman";
let lastName = "Verma";
let email = `Amanverma${random}@gmail.com`;
let telephone = `9866336698`;

let company = "Google";
let address1 = "Full Address:Two Horizon Center,Golf Course Road, DLF Phase 5,Sector 43, Gurugram,Haryana 122002, India";
let address2 = "Full Address:Two Horizon Center,Golf Course Road, DLF Phase 5,Sector 43, Gurugram,Haryana 122002, India";
let city = "Gurugram";
let state = "Uttar Pradesh";
let zipCode = "122002";
let country = "India";


let loginName = `Amanverma${random}`;
let password = "56aEGw8U29fnhu@";
let confirmPassword = "56aEGw8U29fnhu@";

// let userName = 
// let enterPassword = 



test("regestration user", async ({ page }) => {
    const registration = new Register(page);

    await page.goto("https://automationteststore.com/index.php?rt=account/invoice");
    await page.locator("#customer_menu_top").click();
    await page.locator('[title="Continue"]').click();

    await registration.PersonalDetail(name, lastName, email, telephone);

    await registration.Address(company, address1, address2, city, state, zipCode, country);

    await registration.LoginDetail(loginName, password, confirmPassword);

    await page.locator('[title="Continue"]').click();

});

test("verify the login the page ", async ({ page }) => {
    const registration = new Register(page);

    await page.goto("https://automationteststore.com/index.php?rt=account/invoice");
    await page.locator("#customer_menu_top").click();

    await registration.login(loginName,password);
    await page.locator("[title='Login']").click();


});