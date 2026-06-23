// const {test,expect} = require('@playwright/test');
// const { only } = require('node:test');
// test ('browser contex',async({browser})=>
// {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//     // await page.goto('URL');
//     await page.locator('[href="#/auth/register"]').click();
//     input
//     page.pause()
    
// });
const { test, expect } = require('@playwright/test');
const { sign } = require('node:crypto');
// test('verify the page is login', async({browser})=>
// {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://google.com");
//     console.log(await page.title());
//     await expect(page).toHaveTitle("Google");


// });

test('verify the other page', async({page})=>
{   
    const userName = page.locator('#username')
    const signIn = page.locator('#signInBtn')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    await userName.fill("sulabh chauhan");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();    
    console.log(await page.locator("[style*='block']").textContent())
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("rahulshettyacademy");
    const dropdown = await page.locator("select.form-control");
    await dropdown.selectOption('consult');
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator("radiotextsty").last()).toBeChecked
    await signIn.click();   
    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());
    
    const products =  page.locator(".card-body a");
    const count = await products.count();
    for(let i=0; i<count; i++){
        console.log(await products.nth(i).textContent());
    }
    await page.pause();
});

test.only('verify the register the page', async({page})=>
    
{  
 
    const random = Math.floor(Math.random() * 10000);
    const email = `amanverma${random}@gmail.com`;
    // const email = 'amanvermakk001@gmail.com';
    console.log(email);
    
    // console.log(email);
    // const email =`amanvermakk00${i}@gmail.com`
    const password = "12345678@Qa"
    console.log(password);
    const emailLocator = page.locator('#userEmail')
    const passwordLocator = page.locator("#userPassword")
    
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("[href='#/auth/register']").click();
    await page.locator('#firstName').fill("aman");
    await page.locator('#lastName').fill("verma");
    await emailLocator.fill(email);
    await page.locator('#userMobile').fill("9090120987");
    await page.locator('[formcontrolname="occupation"]').selectOption({ label: 'Student' });
    await page.locator('input[value="Male"]').check();
    await passwordLocator.fill(password);
    await page.locator("#confirmPassword").fill(password);
    await page.locator('[formcontrolname="required"]').check();
    await page.locator('#login').click();
    const toastText = await page.locator('#toast-container').textContent();
    console.log("Message =",toastText);
    if(toastText.includes("already")) {
        console.log("user already exist");
        return;
    }
    await page.locator('button[routerlink="/auth"]').click();
    await emailLocator.fill(email);
    await passwordLocator.fill(password);
  
});

test('login page',async({page})=>
{
    const emailLocator = page.locator('#userEmail')
    const passwordLocator = page.locator("#userPassword")
    const password = "12345678@Qa"
    const email = "amanvermakk001@gmail.com"
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await emailLocator.fill(email);
    await passwordLocator.fill(password);
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');
    const title = await page.locator(".card-body b").allTextContents();
    console.log(title);
    await page.pause();

});

test('verify user link is blink', async ({page})=>{
    const userName = page.locator('#username')
    const signIn = page.locator('#signInBtn')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill("rahulshettyacademy");

    await page.locator("[type='password']").fill("Learning@830$3mK2");

    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute('class','blinkingText');

    page.pause()
});

test('child window', async ({browser})=>
{
    const contex = await browser.newContext();
    const page = await contex.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const documentLink = page.locator("[href*='documents-request']");
    const [newpage]= await Promise.all(
    [
        contex.waitForEvent('page'),
        await documentLink.click(),

        ])
    const text = await newpage.locator('.red').textContent();
    const arrayText = text.split('@')
    const domain = arrayText[1].split(" ")[0]
    console.log(domain)

    const userName = page.locator('#username')
    await (userName).type(domain);

    await page.pause();
    console.log(await page.locator(userName).inputvalue());

});