const {expect, request } = require('@playwright/test');
async function gettoken(email,password) {
    const apiContext = await request.newContext();
    const response = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
            data: {
                email: email,
                password: password

            }

        }
    );
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    // console.log(responseBody.token);
    return responseBody.token;

}
module.exports = { gettoken };
