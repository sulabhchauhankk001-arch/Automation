const { test, expect } = require('@playwright/test');
const { gettoken } = require('../../API/authToken');
const testData = require('../../testData/test-data');
const { Dashboard } = require('./dashboard');

let token;
let dashboard;
test.beforeAll(async () => {
    token = await gettoken(
        testData.email, testData.password
    );

    // console.log("token=>",token);
});

test.beforeEach(async ({ page }) => {

    await page.addInitScript((value) => {
        window.localStorage.setItem("eventhub_token", value);
    }, token);//https://eventhub.rahulshettyacademy.com/
    await page.goto("https://eventhub.rahulshettyacademy.com/bookings");
    await page.waitForLoadState('networkidle');
    dashboard = new Dashboard(page);


});

test("Dashboard should load", async ({ page }) => {

    await expect(page).toHaveURL(/eventhub/);
});

test("Verify page title", async ({ page }) => {
    const title = await page.title();
    await expect(page).toHaveTitle(title);

});

test("Verify dashboard menu visibility", async ({ page }) => {
    await page.waitForLoadState('networkidle');
    const menuName = await page.locator('a[data-testid]').allTextContents();
    console.log(menuName);

});

test("Verify event cards are displayed title", async ({ page }) => {
    const eventCard = await dashboard.EventCardTitle();
    console.log(eventCard);

});

test("Verify event cards are displayed date and location", async ({ page }) => {
    const eventCard1 = await dashboard.EventCardDate();
    console.log(eventCard1);

});


test("Verify event details", async ({ page }) => {
    await dashboard.OpenEvent(0)
    await page.waitForLoadState('networkidle');
    console.log("Date:", await page.getByText('Date').count());

    console.log("P Count:", await page.locator('p').count());

    console.log(await page.locator('p').allTextContents());


});

test('verify event details', async ({ page }) => {
    await dashboard.OpenEvent(0)

    await page.waitForTimeout(3000);

    const details = await dashboard.GetEventDetail();


});

test('verify description', async ({ page }) => {
    await dashboard.OpenEvent(0)
    const data = await dashboard.EventDescriptionText();
    console.log(data);
    expect(data.heading).toBe('About this event');
    expect(data.description).toBeTruthy();

});

test('verify test', async ({ page }) => {
    await page.locator('#book-now-btn').nth(0).click();
    const addbutton = await page.getByRole('button', { name: '+' })
    const decreasebutton = await page.locator('div.flex.items-center.gap-3').locator('button').nth(0)

    const quantity = 9
    for (let i = 0; i < quantity; i++) {
        await addbutton.click();
    }
    let ticketCount = Number(await page.locator('#ticket-count').textContent());
    expect(ticketCount).toBe(10);

    for (let i = 0; i < quantity; i++) {
        await decreasebutton.click();
    }
    const finalValue = Number(await page.locator('#ticket-count').textContent());
    expect(finalValue).toBe(1);
});

test('verify ticket count ', async ({ page }) => {
    await dashboard.OpenEvent(0)
    const initialCount = Number(await page.locator('#ticket-count').textContent())
    console.log(initialCount);
    const quantity = 9;
    const increasecount = await dashboard.AddCountTicket(quantity);

    expect(increasecount.ticketCount).toBe(initialCount + quantity);
    const decreaseCount = await dashboard.DecreaseCountTickets(quantity);
    expect(decreaseCount.decreaseCount).toBe(1)

});

test('verify Price of the event Calclutions', async ({ page }) => {
    await dashboard.OpenEvent(1)
    const data = await dashboard.TicketPrice();
    console.log(data);
    expect(data.Price).toBeGreaterThan(0);
    expect(data.NumberOfEvent).toBeGreaterThan(0);
    expect(data.TotalPrice).toBe(data.Price * data.NumberOfEvent);
    await page.waitForTimeout(3000);

});


test('verify Booking details ', async ({ page }) => {
    await dashboard.OpenEvent(0)
    await dashboard.EventBookingDetail(testData.name, testData.email, testData.phoneNumber);
    await dashboard.ConfirmBooking();
    await page.waitForTimeout(1000);
    const details = await dashboard.BookingDetail();
    console.log(details);
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await page.waitForTimeout(3000);
});
test.only('test', async ({ page }) => {
    const menu = await page.locator('div.flex.items-center.gap-2.flex-wrap.mb-2');
    const count = await menu.count();
    for (let i = 0; i < count; i++) {
        const menu1 = await menu.nth(i).locator('span').allTextContents();
        console.log(menu1);
    }


});

test.only('teswt', async ({ page }) => {
    const title = await page.locator('h3.font-semibold.text-gray-900.text-base.truncate.mb-1');
    const count = await title.count();
    for (let i = 0; i < count; i++) {
        const title1 = await title.nth(i).textContent();
        console.log(title1);
    }

});

test.only('event detail', async ({ page }) => {
    const detailsEvent = await page.locator('div.flex.flex-wrap.gap-x-4.gap-y-1.text-sm.text-gray-500');
    const count = await detailsEvent.count();
    for (let i = 0; i < count; i++) {
        const details1 = await detailsEvent.nth(i).locator('span').allTextContents();
        console.log(details1);
    }

});

test.only('Cancel all bookings', async ({ page }) => {

    const cancelButton = page.locator('#cancel-booking-btn');

    const confirmButton = page.locator('#confirm-dialog-yes');

    while (await cancelButton.count() > 0) {
        console.log('Remaining =>', await cancelButton.count());

        await cancelButton.first().click();

        await confirmButton.click();

        await page.waitForTimeout(500);
    }

    expect(await cancelButton.count()).toBe(0);
});
test.only('event detail@123', async ({ page }) => {
    await page.getByRole('button', { name: 'View Details' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(200);
    const detail = await page.locator('div.space-y-3');
    const count = await detail.count();
    const summary ={};
    for (let i = 0; i < count; i++) {
        const details = await detail.nth(i).locator('span').allTextContents();
        await page.waitForTimeout(2300)
        summary[details[0].trim()] = details[1].trim();
        console.log(summary);
    }

});

test.only('event detailggg', async ({ page }) => {
    await page.getByRole('button', { name: 'View Details' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(200);
    const detail = await page.locator('div.space-y-3');
    const count = await detail.count();
    const summary ={};

    for (let i = 0; i < count; i++) {
        await page.waitForTimeout(200);
        const details = await detail.nth(i).locator('span').allTextContents();
        for (let j =0; j<details.length; j+=2){
            await page.waitForTimeout(200);
            summary[details[j].trim()] = details[j+1]?.trim();
        }
    }
    console.log(summary);

});

test.only('event detail duplicates', async ({ page }) => {

    await page.getByRole('button', { name: 'View Details' }).click();
    await expect(page.locator('div.space-y-3 span').first()).toBeVisible();

    const detail = page.locator('div.space-y-3');

    const summary = {};

    const count = await detail.count();

    for (let i = 0; i < count; i++) {

        const details = await detail
            .nth(i)
            .locator('span')
            .allTextContents();

        if (details.length === 0) {
            continue;
        }

        for (let j = 0; j < details.length; j += 2) {

            const key = details[j]?.trim();
            const value = details[j + 1]?.trim();

            if (key && value) {
                summary[key] = value;
            }
        }
    }

    console.log(summary);

    expect(Object.keys(summary).length)
        .toBeGreaterThan(0);

});