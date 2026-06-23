const { test, expect } = require('@playwright/test');
const { Dashboard } = require('./ecomm_dashboard');
const { Register } = require('./ecomm');

let loginName = "Amanverma76874";
let password = "56aEGw8U29fnhu@";
let productName = "BENEFIT GIRL MEETS PEARL";

test("get all product", async ({ page }) => {
    const registration = new Register(page);
    const dashboard = new Dashboard(page);

    await page.goto("https://automationteststore.com/index.php?rt=account/invoice");

    await page.locator("#customer_menu_top").click();

    await registration.login(loginName, password);

    await page.locator("[title='Continue']");


    await page.locator(".active.menu_home").click();

    await dashboard.allProduct("BENEFIT GIRL MEETS PEARL");

    await dashboard.addTocart();

    await page.locator('#cart_checkout1').click();
    await page.locator('#checkout_btn').click();

    // await dashboard.addtocartElement();

    // await page.locator("[title='Added to cart']").click();




});
test("testing dropdown", async ({ page }) => {
    await page.goto("https://demos.telerik.com/kendo-ui/dropdownlist/basic-usage");
    const dropdown = page.locator(".k-picker").first();
    await dropdown.click();
    await page.locator(".k-list-item").filter({ hasText: "Grey" }).click({ force: true });


});

test("dropdown second", async ({ page }) => {
    await page.goto("https://demos.telerik.com/kendo-ui/dropdownlist/basic-usage");
    const dropdown = page.locator(".k-picker").nth(1);
    await dropdown.click();
    await page.locator(".k-list-item").filter({ hasText: "L - 7 1/8" }).click({ force: true });

});

test("dropdown differnt type", async ({ page }) => {
    await page.goto("https://semantic-ui.com/modules/dropdown.html#/definition");
    const drop = await page.locator("[data-element='dropdown']").filter({ hasText: "Material" }).click();
    await page.locator("[data-value='Material']").click();

    //     await page.goto(
    //    "https://semantic-ui.com/modules/dropdown.html#/definition"
    // );

    // // Open dropdown
    // await page.locator("[data-element='dropdown']")
    //     .first()
    //     .click();

    // // Parent dropdown
    // const parentDropdown =
    //     page.locator(".menu.transition.visible");

    // // Child items ONLY inside parent
    // const options =
    //     parentDropdown.locator(".item");

    // // Count
    // const count = await options.count();

    // console.log(count);

    // // Iterate
    // for(let i = 0; i < count; i++){

    //     const text =
    //         await options.nth(i).innerText();

    //     console.log(text);

    // }

});

test("dropdown next", async ({ page }) => {
    test.setTimeout(120000);
    await page.goto("https://semantic-ui.com/modules/dropdown.html#/definition");

    const count = await page.locator(".scrolling.menu .item").count();

    for (let i = 0; i < count - 1; i++) {
        await page.locator("#languages").click();
        const languages = page.locator(".scrolling.menu .item");
        const language = languages.nth(i);
        const langName = await language.getAttribute("data-english");
        if (langName === null) {
            break;
        }
        console.log("selecting", langName);
        await language.click();
        const closeBtn = page.locator(".close.icon:visible");
        try {
            await closeBtn.waitFor({ state: "visible", timeout: 3000 });

            await closeBtn.click();
            await page.locator(".ui.dimmer.modals.page.transition.visible.active").waitFor({state: "hidden"});
            console.log("popup close");

        } catch {
            console.log("Popup Not Appeared");
        }
    }

});

test("dropdown test",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const dropdown = page.locator("[id='dropdown-class-example']" );
    await dropdown.selectOption("Option3");
    await page.pause();


});

test.only("function test",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const checkbox = page.locator("input[type='checkbox']");
    const count = await checkbox.count();
    for(let i =0; i<count; i++){
        await checkbox.nth(i).check();
        await expect(checkbox.nth(i)).toBeChecked();

    }
    await page.pause();


});