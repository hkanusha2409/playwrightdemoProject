class CartPage {
  constructor(page) {
    this.page = page;
    this.productItem = page.locator('div li');
    this.productName = page.locator('.cartSection h3');
  }

  async VerifyProductInCart(productName) {
    await this.productItem.first().waitFor();
    const bool = await this.page.locator("h3:has-text('" + productName + "')").isVisible();
    return bool;
  }
}

module.exports = { CartPage };
