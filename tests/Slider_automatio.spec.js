const { test, expect } = require('@playwright/test');
const { only } = require('node:test');

// test("slider test", async ({ page }) => {
//     await page.goto("https://demos.telerik.com/kendo-ui/slider/index");


//     const slider = page.locator('.k-draghandle').first();
//     const box = await slider.boundingBox();

//     await page.mouse.move(
//         box.x + box.width / 2, box.y + box.height / 2
//     );
//     await page.mouse.down();

//     await page.mouse.move(
//         box.x - 100, box.y,{ steps: 10 }
//     );
//     await page.mouse.up();
// });


test("Slider Automation", async ({ page }) => {

    await page.goto("https://demos.telerik.com/kendo-ui/slider/index");

    const slider = page.locator(".k-draghandle").first();

    // Slider Position
    const box = await slider.boundingBox();

    // Mouse slider ke center par le jao
    await page.mouse.move(
        box.x + box.width / 2,
        box.y + box.height / 2
    );

    // Hold Mouse
    await page.mouse.down();

    // Step by Step Move Left
    for (let i = 0; i <= 397; i++) {
        await page.mouse.move(
            box.x - i,
            box.y
        );


    }
    for (let i = 0; i <= 397; i++) {

        await page.mouse.move(
            box.x + i,
            box.y
        )
    };


    
    // Release Mouse
    await page.mouse.up();




});

