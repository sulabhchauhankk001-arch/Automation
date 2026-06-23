class Login {
    constructor(page) {
        this.page = page
        this.emailLocator = page.locator('[id="email"]');
        this.password = page.locator('[id="password"]');
        this.signIn = page.locator('[id="login-btn"]');

    }
    async LoginData(email,password) {
        await this.emailLocator.fill(email);
        await this.password.fill(password);
        await this.signIn.click();

    };
}
module.exports = { Login };