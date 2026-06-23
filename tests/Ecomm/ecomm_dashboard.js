export class Dashboard {
    constructor(page) {
        this.page = page;
        this.productList = page.locator("[class='col-md-3 col-sm-6 col-xs-12']");
        this.allProductList = [];
        this.cartButton = page.locator('.productcart');
        this.addtocart = page.locator('[title="Added to cart"]');

    }


    async allProduct(productName) {
        const count = await this.productList.count();

        for (let i = 0; i < count; i++) {
            const allProductList = await this.productList.nth(i).locator(".prdocutname").innerText();
            console.log(allProductList)
            
             if (allProductList.trim().toUpperCase() === productName.toUpperCase()) {

            console.log("Product Found");

            await this.productList
                .nth(i)
                .locator(".productcart")
                .click();

            break;
        }
        }
    };

    async addTocart(){
        await this.addtocart.click()
        
    }

}