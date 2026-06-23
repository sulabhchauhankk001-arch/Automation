class RegistrationPage {
    constructor(page) {
        this.page = page;
        this.emailField = page.locator('[id="register-email"]');
        this.password = page.locator('[id="register-password"]');
        this.confirmPassword = page.locator('[placeholder*=Repeat]');
        this.createAccount = page.locator('#register-btn');

    }
    async Navigate() {
        await this.page.goto("https://eventhub.rahulshettyacademy.com/login");
        await this.page.waitForLoadState('networkidle');
    }
    async Registration(email,password,confirmPassword){
        await this.emailField.fill(email);
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmPassword);
        await this.createAccount.click();

    }

}

module.exports = { RegistrationPage };