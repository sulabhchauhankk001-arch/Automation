import { expect } from '@playwright/test';
export class Register {
    constructor(page) {
        this.page = page;
        this.name = page.locator("#AccountFrm_firstname");
        this.lastName = page.locator("#AccountFrm_lastname");
        this.email = page.locator("#AccountFrm_email");
        this.telephone = page.locator("#AccountFrm_telephone");

        this.company = page.locator("#AccountFrm_company");
        this.address1 = page.locator("#AccountFrm_address_1");
        this.address2 = page.locator("#AccountFrm_address_2");
        this.city = page.locator("#AccountFrm_city");
        this.state = page.locator("#AccountFrm_zone_id");
        this.zipCode = page.locator("#AccountFrm_postcode");
        this.country = page.locator("#AccountFrm_country_id");

        this.loginName = page.locator("#AccountFrm_loginname");
        this.password = page.locator("#AccountFrm_password");
        this.confirmPassword = page.locator("#AccountFrm_confirm");
        this.radiobutton = page.locator("#AccountFrm_newsletter1");
        this.policycheck = page.locator("#AccountFrm_agree");
        this.continue = page.locator("[title='Continue']");

        this.userName = page.locator("#loginFrm_loginname");
        this.enterPassword = page.locator("#loginFrm_password")
    }

    async PersonalDetail(name, lastName, email, telephone) {
        await this.name.fill(name);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.telephone.fill(telephone);

    };

    async Address(company, address1, address2, city, state, zipCode, country) {

        await this.company.fill(company);
        await this.address1.fill(address1);
        await this.address2.fill(address2);
        await this.city.fill(city);
        await this.country.selectOption({ label: country });
        await this.state.selectOption({ label: state });
        await this.zipCode.fill(zipCode);

    };

    async LoginDetail(loginName,password,confirmPassword){
        await this.loginName.fill(loginName);
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmPassword);
        await this.radiobutton.check();
        await this.policycheck.check();
        await this.continue.click();


    }

    async login(loginName,password){
        this.userName.fill(loginName);
        this.enterPassword.fill(password);
        console.log("login name is: ",loginName)
        console.log("password name is: ",password)


    }


}