import { expect } from '@playwright/test';
export class LoginPage {

    constructor(page) {
        this.page = page;
        this.userNameLocator = page.locator("#user-name");
        this.passwordLocator = page.locator("#password");
        this.loginLocator = page.locator("#login-button");
        this.menubutton = page.locator("#react-burger-menu-btn");
        this.allMenuButton = page.locator(".bm-menu a");
        this.webLink = ("https://www.saucedemo.com/")

        this.errorMessage = page.locator('[data-test="error"]');

    }
    async webLinkOpen() {
        await this.page.goto(this.webLink);

    }

    async login(username, password) {
        await this.userNameLocator.fill(username);
        await this.passwordLocator.fill(password);
        await this.loginLocator.click();
    }
    async logout(logoutText) {

        await this.menubutton.click();
        const count = await this.allMenuButton.count();

        for (let i = 0; i < count; i++) {

            const menuText = await this.allMenuButton.nth(i).textContent();
            console.log(menuText);

            if (menuText.trim() === logoutText) {
                await this.allMenuButton.nth(i).click();
                break;

            }

        }

    }

    async errorValidation(expectedMessage) {

        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toHaveText(expectedMessage);

    }

    async verifyPasswordMasked(password){
        await this.passwordLocator.fill(password);
        await expect(this.passwordLocator).toHaveValue(password);
        await expect(this.passwordLocator).toHaveAttribute('type','password');
    }

    async ClearUserName(username){
        await this.userNameLocator.fill(username);
        await expect(this.userNameLocator).toHaveValue(username);
        await this.userNameLocator.clear();
        await expect(this.userNameLocator).toHaveValue('');

    }

}