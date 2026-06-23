const { test, expect, request } = require('@playwright/test');
const testData = require('../../testData/test-data');
test("test dropdown", async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const username = await page.locator('[name="username"]').fill('Admin');
    const password = await page.locator('[name="password"]').fill('admin123');
    const login = await page.locator('[type="submit"]').click()

    const submitButton = await page.getByRole('link', { name: 'PIM' });
    await submitButton.click();

    const dropdown = await page.locator('.oxd-select-text-input').nth(3).click();
    await page.waitForTimeout(5000)
    await page.waitForSelector('.oxd-select-dropdown[role="listbox"]', { state: 'visible' });
    const dropdownValue = page.locator('.oxd-select-option span');
    const count = await dropdownValue.count();
    console.log('options is ', count);
    for (let i = 0; i < count; i++) {
        const text = await dropdownValue.nth(i).innerText();
    }
    const selectOption = await dropdownValue.filter({ hasText: 'TechOps' }).click();

});

test("alert handling", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    })
    await page.locator('[id="alertexamples"]').click();
    await expect(page.getByText('You triggered and handled the alert dialog')).toBeVisible();
});

test("alert handling accept the alert", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toContain('I am a confirm alert');
        await dialog.accept();
    })
    await page.locator('[id="confirmexample"]').click();
    await expect(page.getByText('You clicked OK, confirm returned true.')).toBeVisible();
});

test("alert prompt alert", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/basics/alerts-javascript/');
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toContain('I prompt you');
        expect(dialog.defaultValue()).toBe('change me');

        await dialog.accept('Ankit');
    })
    await page.locator('#promptexample').click();
    await expect(page.locator('#promptreturn')).toHaveText('Ankit');
});

let token;
test('Get Bookings with Dynamic Token', async ({ request }) => {

    // Login API
    const loginResponse = await request.post(
        'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {
            data: {
                email: testData.email,
                password: testData.password
            }
        }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginData = await loginResponse.json();

    console.log("Login Response:");
    console.log(loginData);

    token = loginData.token;

    console.log("Token:");
    console.log(token);

    // Booking API
    const bookingResponse = await request.get(
        'https://api.eventhub.rahulshettyacademy.com/api/bookings?page=1&limit=10',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            }
        }
    );

    expect(bookingResponse.ok()).toBeTruthy();

    console.log("Status Code:", bookingResponse.status());

    const bookingData = await bookingResponse.json();

    console.log("Bookings Response:");
    console.log(JSON.stringify(bookingData, null, 2));

    const eventDetailsResponse = await request.get('https://api.eventhub.rahulshettyacademy.com/api/events/2',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            }
        }
    );
    expect(eventDetailsResponse.ok()).toBeTruthy();
    console.log("status Code", eventDetailsResponse.status());
    const eventDetailsdata = await eventDetailsResponse.json();
    console.log('Response event detail:');
    console.log(JSON.stringify(eventDetailsdata, null, 2));

    console.log("**************************************************************************************")
    const booking = await request.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            },
            data: {
                customerEmail: testData.email,
                customerName: testData.name,
                customerPhone: testData.phoneNumber,
                eventId: 1,
                quantity: 2
            }
        }
    )
    expect(booking.ok()).toBeTruthy();
    const bookingData1 = await booking.json();
    console.log("create the booking");
    console.log(JSON.stringify(bookingData1, null, 2));


});

test("delete all the booked event", async ({ request }) => {
    const loginResponse = await request.post(
        'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {
            data: {
                email: testData.email,
                password: testData.password
            }
        }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginData = await loginResponse.json();

    console.log("Login Response:");
    console.log(loginData);

    token = loginData.token;

    console.log("Token:");
    console.log(token);
    const deleteBooking = await request.delete('https://api.eventhub.rahulshettyacademy.com/api/bookings',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            }
        }
    );
    console.log(deleteBooking.status());
    console.log(token);
    expect(deleteBooking.ok()).toBeTruthy();
    const deleteBookingResponse = await deleteBooking.json();
    console.log("Detele the all booking")
    console.log(JSON.stringify(deleteBookingResponse, null, 2));

});

test("test file handling", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/files/file-upload/');
    await page.locator('#fileinput').setInputFiles('D:/study material/Exercise 3/Exercise 3.pdf');

});

test("test file is drag and drop", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/interaction/drag-drop/');
    await page.locator('#draggable1').dragTo(page.locator('#droppable1'));
});

test("test File download", async ({ page }) => {
    await page.goto('https://testpages.eviltester.com/pages/files/file-downloads/');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('[onclick="directDownload()"]').click();
    const download = await downloadPromise;
    await download.saveAs(`C:/Users/hp/Downloads/Meera/${download.suggestedFilename('ankit.txt')}`);
    const path = await download.path('C:/Users/hp/Downloads/Meera');
});

test("User registered", async ({ request }) => {
    const registeredResponse = await request.post('https://api.eventhub.rahulshettyacademy.com/api/auth/register',
        {
            headers: {
                'accept': 'application/json',
                'Content-Type': 'application/json'
            },
            data: {
                email: testData.email,
                password: testData.password
            }
        });
    console.log(registeredResponse.status());
    expect(registeredResponse.ok()).toBeTruthy();
    const registrationData = await registeredResponse.json();
    console.log("print console.log");
    console.log(JSON.stringify(registrationData, null, 2));

});

test.only("token print",async({request})=>{
    const tokenresponse = await request.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:{
                userEmail:testData.useremail,
                userPassword:testData.userpassword
            }
        });
        console.log(tokenresponse.status());
        expect(tokenresponse.ok()).toBeTruthy();
        const tokendata = await tokenresponse.json();
        console.log("token response");
        console.log(JSON.stringify(tokendata,null,2));
        console.log("==============================================================================")
        const token = tokendata.token;
        console.log(token);
});