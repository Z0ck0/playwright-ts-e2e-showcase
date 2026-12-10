import { test, expect } from '../src/fixtures/test';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { products } from '../src/data/products';
import { checkoutCustomer } from '../src/data/users';

test.describe('Checkout', () => {
  test('a customer can buy two items end to end', async ({ loggedIn, cartPage, checkoutPage }) => {
    const basket = [products.backpack, products.onesie];
    for (const product of basket) await loggedIn.addToCart(product);

    await loggedIn.openCart();
    await expect(cartPage.itemNames).toHaveText(basket.map((p) => p.name));

    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(checkoutCustomer);

    await test.step('order summary adds up', async () => {
      const expectedSubtotal = basket.reduce((sum, p) => sum + p.price, 0);
      const subtotal = CheckoutPage.amount(await checkoutPage.subtotal.textContent());
      const tax = CheckoutPage.amount(await checkoutPage.tax.textContent());
      const total = CheckoutPage.amount(await checkoutPage.total.textContent());

      expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  const requiredFields = [
    { field: 'firstName', message: 'First Name is required' },
    { field: 'lastName', message: 'Last Name is required' },
    { field: 'postalCode', message: 'Postal Code is required' },
  ] as const;

  for (const { field, message } of requiredFields) {
    test(`checkout blocks an empty ${field}`, async ({ loggedIn, cartPage, checkoutPage }) => {
      await loggedIn.addToCart(products.boltTShirt);
      await loggedIn.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomerInfo({ ...checkoutCustomer, [field]: '' });

      await expect(checkoutPage.error).toContainText(message);
    });
  }
});
