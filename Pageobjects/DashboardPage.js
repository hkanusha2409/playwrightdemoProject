class DashboardPage {
  constructor(page) {
    this.products = page.locator('.card-body');
    this.productname = page.locator('.card-body b');
    this.cart = page.locator('[routerlink*=cart]');
  }

  async searchProductAndAddToCart(productName) {
    await this.productname.first().waitFor();
    const productCount = await this.products.count();
    for (let i = 0; i < productCount; i++) {
      if ((await this.products.nth(i).locator('b').textContent()) === productName) {
        await this.products.nth(i).locator('text= Add to Cart').click();
        break;
      }
    }
  }

  async NavigateToCart() {
    await this.cart.click();
  }
}

module.exports = { DashboardPage };
