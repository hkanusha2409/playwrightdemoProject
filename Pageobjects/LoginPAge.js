class LoginPAge {
  constructor(page) {
    this.page = page;
    this.loginBtn = page.locator('#login');
    this.userEmail = page.locator('#userEmail');
    this.userPassword = page.locator('#userPassword');
  }

  async goTo() {
    await this.page.goto('https://rahulshettyacademy.com/client');
  }
  async loginValid(username, Password) {
    await this.userEmail.fill(username);
    await this.userPassword.fill(Password);
    await this.loginBtn.click();
  }
}
module.exports = { LoginPAge };
