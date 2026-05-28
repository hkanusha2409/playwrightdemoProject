const { LoginPAge } = require('../Pageobjects/LoginPAge');
const { DashboardPage } = require('../Pageobjects/DashboardPage');
const { CartPage } = require('../Pageobjects/CartPage');
const { CheckoutPage } = require('../Pageobjects/CheckoutPage');
class POManager {
  constructor(page) {
    this.page = page;
    this.loginpage = new LoginPAge(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }

  getLoginPAge() {
    return this.loginpage;
  }
  getDashboardPage() {
    return this.dashboardPage;
  }
  getCartPage() {
    return this.cartPage;
  }
  getCheckoutPage() {
    return this.checkoutPage;
  }
}

module.exports = { POManager };
