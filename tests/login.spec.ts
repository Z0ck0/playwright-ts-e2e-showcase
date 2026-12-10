import { test, expect } from '../src/fixtures/test';
import { users } from '../src/data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user lands on the product list', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked-out user sees a clear error and stays on login', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.error).toContainText('Sorry, this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login({ username: users.standard.username, password: 'wrong-password' });

    await expect(loginPage.error).toContainText(
      'Username and password do not match any user in this service',
    );
  });

  const missingFields = [
    { case: 'username', creds: { username: '', password: 'secret_sauce' }, message: 'Username is required' },
    { case: 'password', creds: { username: 'standard_user', password: '' }, message: 'Password is required' },
  ];

  for (const { case: field, creds, message } of missingFields) {
    test(`empty ${field} shows "${message}"`, async ({ loginPage }) => {
      await loginPage.login(creds);
      await expect(loginPage.error).toContainText(message);
    });
  }

  test('protected page redirects to login when signed out', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
