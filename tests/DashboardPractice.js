import { expect } from '@playwright/test';
export class Dashboard {
    constructor(page) {
        this.page = page;
        this.allCards = this.page.locator('.inventory_item');
        this.cartIcon = page.locator(".shopping_cart_link");
        this.productText = page.locator(".inventory_item_name");
        this.checkoutButton = page.locator("[data-test='checkout']");
        this.firstName = page.locator("[data-test='firstName']");
        this.lastName = page.locator("[data-test='lastName']");
        this.PostalCode = page.locator("[data-test='postalCode']");
        this.dropDownSection = page.locator('[data-test="product-sort-container"]');
        this.priceOrder = page.locator('[data-test="inventory-item-price"]');
        this.allPrices = page.locator('[data-test="inventory-item-price"]');

    }

    async getTitles() {

        const count = await this.allCards.count();
        for (let i = 0; i < count; i++) {
            const card = this.allCards.nth(i);
            const title = await card.locator(".inventory_item_name ").textContent();
            console.log(title);
        }
    }

    async addToCart(productName) {
        const count = await this.allCards.count();
        for (let i = 0; i < count; i++) {
            const card = this.allCards.nth(i);
            const title = await card.locator(".inventory_item_name ").textContent();
            console.log(title);
            if (title.trim() === productName) {
                await card.locator("[name*='add-to-cart']").click();
                break;
            }
        }

    }

    async clickOnCartIcon() {
        await this.cartIcon.click();
    }

    async errorValidationDas(expectedMessage1) {

        await expect(this.productText).toBeVisible();
        await expect(this.productText).toHaveText(expectedMessage1);

    }

    async ClickCheckOutButton() {

        await this.checkoutButton.click();
    }
    async userDetail(name, lastname, postalcode) {
        await this.firstName.fill(name);
        await this.lastName.fill(lastname);
        await this.PostalCode.fill(postalcode)


    }
    async dropDownSelection(dropdownValue) {

        await this.dropDownSection.selectOption(dropdownValue)
        await expect(this.dropDownSection).toHaveValue(dropdownValue);


    }
    async orderPrice() {
        
        await this.priceOrder.random()


    }

    async getAllPrices(){

    const count = await this.allPrices.count();

    for(let i = 0; i < count; i++){

        const price = await this.allPrices
        .nth(i)
        .textContent();

        console.log(price);
    }
}
} 