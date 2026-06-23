const { test, expect } = require('@playwright/test');
const { sign } = require('node:crypto');
import { LoginPage } from './Loginpractice';


let username = "standard_user";
let password = "secret_sauce";
let logoutText = "Logout";

test("Verify user can login with valid credentials", async ({page})=>{
    
    const loginPage = new LoginPage(page);

  await loginPage.webLinkOpen();

  await loginPage.login(username, password);
  
  await loginPage.logout(logoutText);
  

});

test("Verify error when username is invalid", async ({page})=>{
    const loginPage = new LoginPage(page);

    await loginPage.webLinkOpen();

    await loginPage.login('dgdfjhgfjh', password);

    await loginPage.errorValidation('Epic sadface: Username and password do not match any user in this service');
    
});

test("Verify error when password is invalid", async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.login(username, "gfufuufud");
    await loginPage.errorValidation('Epic sadface: Username and password do not match any user in this service');


});

test("Verify validation when username is empty", async ({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.login('',password);
    await loginPage.errorValidation('Epic sadface: Username is required'); 


});

test("Verify validation when password is empty", async ({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.login(username,'');
    await loginPage.errorValidation('Epic sadface: Password is required'); 


});

test("Verify validation when both fields are empty", async ({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.login('','');
    await loginPage.errorValidation('Epic sadface: Username is required'); 


});

test("Verify password field masks the input", async ({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.verifyPasswordMasked(password);

});

test("	Verify user can clear username field", async ({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.webLinkOpen();
    await loginPage.ClearUserName(username);

});

