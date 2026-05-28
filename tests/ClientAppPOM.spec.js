import { test, expect } from '@playwright/test';
const { customtest } = require('../Utility/TestDataAsFixtures');
const { POManager } = require('../Pageobjects/POManager');

const dataset = JSON.parse(JSON.stringify(require('../Utility/ClientAppPOM.json'))); //need to convert json to string and then to object

for (const data of dataset) {
  test(`Demo App for ${data.productName}`, async ({ page }) => {
    const pOManager = new POManager(page);

    //Login Page
    const loginpage = pOManager.getLoginPAge();
    await loginpage.goTo();
    await loginpage.loginValid(data.username, data.Password);

    //DashboardPage
    const dashboardPage = pOManager.getDashboardPage();
    await dashboardPage.searchProductAndAddToCart(data.productName);
    await dashboardPage.NavigateToCart();

    //CartPage product verification
    const cartPage = pOManager.getCartPage();
    const result = await cartPage.VerifyProductInCart(data.productName);
    await expect(result).toBeTruthy();

    //checkoutPage
    const checkoutPage = pOManager.getCheckoutPage();
    await checkoutPage.FillDetailsAndPlaceOrder(data.Country);
    const checkoutconfirmresult = checkoutPage.VerifyOrderedPlaceAndcaptureID();
    await expect(checkoutconfirmresult).toBeTruthy();
    const checkoutconfirmresultComparison = checkoutPage.CaptureIDAndSerachInTable();
    await expect(checkoutconfirmresultComparison).toBeTruthy();
  });
}

customtest.only('CustomTest', async ({ page, testdataForOrders }) => {
  const pOManager = new POManager(page);

  //Login Page
  const loginpage = pOManager.getLoginPAge();
  await loginpage.goTo();
  await loginpage.loginValid(testdataForOrders.username, testdataForOrders.Password);

  //DashboardPage
  const dashboardPage = pOManager.getDashboardPage();
  await dashboardPage.searchProductAndAddToCart(testdataForOrders.productName);
  await dashboardPage.NavigateToCart();

  //CartPage product verification
  const cartPage = pOManager.getCartPage();
  const result = await cartPage.VerifyProductInCart(testdataForOrders.productName);
  await expect(result).toBeTruthy();

  //checkoutPage
  const checkoutPage = pOManager.getCheckoutPage();
  await checkoutPage.FillDetailsAndPlaceOrder(testdataForOrders.Country);
  const checkoutconfirmresult = await checkoutPage.VerifyOrderedPlaceAndcaptureID();
  await expect(checkoutconfirmresult).toBeTruthy();
});
