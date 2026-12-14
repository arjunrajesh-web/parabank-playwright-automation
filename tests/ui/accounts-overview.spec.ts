import { test, expect } from '../../fixtures/baseFixture';

test.describe('Accounts Overview', () => {
  test('ACC-01 accounts overview shows account @smoke', async ({ page, accountsPage, user }) => {
    await accountsPage.open();
    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
    expect(await accountsPage.getAccountCount()).toBeGreaterThan(0);
  });

  test('ACC-02 total balance equals sum of accounts', async ({ accountsPage, user }) => {
    await accountsPage.open();
    const sum = await accountsPage.getSumOfBalances();
    const total = await accountsPage.getTotalBalance();
    expect(total).toBeCloseTo(sum, 2);
  });
});