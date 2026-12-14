import { test, expect } from '../../fixtures/baseFixture';

test.describe('Request Loan', () => {
  test('LON-01 loan request is processed', async ({ page, loanPage, user }) => {
    await loanPage.open();
    await loanPage.apply('100', '10');
    await expect(page.getByText('Loan Request Processed')).toBeVisible();
    await expect(loanPage.loanStatus()).toHaveText(/Approved|Denied/);
  });

  test('LON-02 approved loan shows a new account id', async ({ page, loanPage, user }) => {
    await loanPage.open();
    await loanPage.apply('100', '50');
    await expect(page.getByText('Loan Request Processed')).toBeVisible();
    const status = await loanPage.loanStatus().textContent();
    test.skip(!status?.includes('Approved'), 'Loan was not approved, so no account is created');
    await expect(page.locator('#newAccountId')).toBeVisible();
  });

  test('LON-03 empty fields show an error', async ({ page, loanPage, user }) => {
    await loanPage.open();
    await loanPage.apply('', '');
    await expect(page.locator('.error').filter({ visible: true }).first()).toBeVisible();
  });

  test('LON-04 down payment larger than balance is not approved', async ({ page, loanPage, user }) => {
    await loanPage.open();
    await loanPage.apply('100', '99999999');
    // either an error message or a denied status is acceptable; record what the site really does
    const denied = page.getByText(/Denied|error/i).first();
    await expect(denied).toBeVisible();
  });
});