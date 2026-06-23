const {test,expect} = require('@playwright/test');
const { only } = require('node:test');

test("Ui operations by css practice",async({page})=>{
    page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByLabel('Employed').check();
    await page.getByPlaceholder('Password').fill("abcd");
    await page.getByRole("button",{name:'Submit'}).click();

    await page.pause();

});