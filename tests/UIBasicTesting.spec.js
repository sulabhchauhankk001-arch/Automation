const {test,expect} = require('@playwright/test');
const { only } = require('node:test');
// const {expect} = require('../playwright.config');


// test ('browser contex',async({browser})=>
// {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://www.webpagetest.org/");
//     console.log(await page.title());


// });

// test ('first test case is my playwright',async({page})=>
// {
//     await page.goto("https://google.com");
// console.log(await page.title());
//  await expect(page).toHaveTitle("Google");

// });

test ('browser contex',async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/");
    console.log(await page.title());
    const dropdown = page.locator('select');
    await dropdown.selectOption('Aruba');
    // await page.locator('select').selectOption({ label: 'Aruba' });
    // await page.pause();
    

});

const add = (a,b)=>{
    return a+b

}

const apple =() =>{
    console.log("apple is a sure")
}

test('login',async ({ page }) =>{

}
);














test('login password', async ({page})=>{
    console.log("test is complete")
}

)