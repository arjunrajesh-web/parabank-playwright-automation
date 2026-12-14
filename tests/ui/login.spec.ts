import { test, expect } from '../../fixtures/baseFixture';
import { invalidLogins } from '../../test-Data/negativeData';

test.describe('Login', () => {
  test('LOG-01 valid login @smoke', async ({ page, loginPage, user }) => {
    await loginPage.logout();
    await loginPage.login(user.username, user.password);
    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
  });

  test('LOG-02 wrong password shows error @smoke', async ({ page, loginPage, user }) => {
    await loginPage.logout();
    await loginPage.login(user.username, 'WrongPass@1');
    await expect(page.locator('.error')).toBeVisible();
  });

  test('LOG-05 logout @smoke', async ({ page, loginPage, user }) => {
    await loginPage.logout();
    await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  });
});

test.describe('Login - negative', () => {
  for (const data of invalidLogins) {
    test(`LOG-03/04 ${data.name}`, async ({ page, loginPage }) => {
      await loginPage.open();
      await loginPage.login(data.username, data.password);
      await expect(page.locator('.error')).toBeVisible();
    });
  }
});