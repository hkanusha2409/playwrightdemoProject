const base = require('@playwright/test');

exports.customtest = base.test.extend({
  testdataForOrders: {
    productName: 'ZARA COAT 3',
    username: 'anusha123hk@gmail.com',
    Password: 'Anusha@123',
    Country: ' India',
  },
});
