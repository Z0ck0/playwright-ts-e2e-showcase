import { test, expect } from '../src/fixtures/test';
import { products } from '../src/data/products';

test.describe('Inventory', () => {
  test('sorting by price low to high orders the list ascending', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorting by price high to low orders the list descending', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorting by name Z to A reverses alphabetical order', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');

    const names = await loggedIn.itemNames.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('cart badge tracks adding and removing items', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();

    await loggedIn.addToCart(products.backpack);
    await loggedIn.addToCart(products.bikeLight);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart(products.backpack);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
