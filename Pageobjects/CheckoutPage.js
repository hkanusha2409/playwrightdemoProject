class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkout = page.locator('text=Checkout');
    this.selectCountry = page.locator('[placeholder*=Country]');
    this.countryList = page.locator('.ta-results');
    this.placeOrderBtn = page.locator('text=Place Order ');
    this.orderplacedThanks = page.locator('.hero-primary');
    this.orderId = page.locator('label.ng-star-inserted');
    this.order = page.locator('[routerlink="/dashboard/myorders"]');
    this.tablerow = page.locator('table tr');
    this.orderIdConfirmation = page.locator('.col-text');
  }

  async FillDetailsAndPlaceOrder(Country) {
    await this.checkout.click();
    await this.selectCountry.pressSequentially('ind');
    await this.countryList.waitFor();
    const countrylistCount = await this.countryList.locator('button').count();
    console.log(countrylistCount);

    for (let i = 0; i < countrylistCount; i++) {
      if ((await this.countryList.locator('button').nth(i).textContent()) === Country) {
        await this.countryList.locator('button').nth(i).click();
        break;
      }
    }

    await this.placeOrderBtn.click();
  }

  async VerifyOrderedPlaceAndcaptureID() {
    await this.orderplacedThanks.waitFor();
    const result = await this.orderplacedThanks.isVisible();
    return result;
  }

  async CaptureIDAndSerachInTable() {
    await this.orderId.waitFor();

    const id = await this.orderId.textContent();
    const cleanId = id.replaceAll('|', '').trim();

    await this.order.first().click();

    const rows = this.page.locator('tbody tr');

    await rows.first().waitFor();

    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);

      const rowOrderId = (await row.locator('th').textContent())?.trim();

      console.log('Row ID:', rowOrderId);

      if (rowOrderId && cleanId.includes(rowOrderId)) {
        await row.locator('button:has-text("View")').click();
        break;
      }
    }

    await this.orderIdConfirmation.waitFor();

    const orderId = await this.orderIdConfirmation.textContent();

    return orderId.includes(cleanId);
  }
}

module.exports = { CheckoutPage };
