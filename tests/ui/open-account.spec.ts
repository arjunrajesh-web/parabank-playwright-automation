import { test, expect } from '../../fixtures/baseFixture';
import { MESSAGES } from '../../utils/constants';

test.describe('Open New Account', () => {
  test('OPN-01 open savings account @smoke', async ({ page, openAccountPage, user }) => {
    await openAccountPage.open();
    await openAccountPage.openAccount('SAVINGS');
    await expect(page.getByText(MESSAGES.accountOpened)).toBeVisible();
    expect(await openAccountPage.getNewAccountId()).toMatch(/^\d+$/);
  });

  test('OPN-02 open checking account', async ({ page, openAccountPage, user }) => {
    await openAccountPage.open();
    await openAccountPage.openAccount('CHECKING');
    await expect(page.getByText(MESSAGES.accountOpened)).toBeVisible();
  });
});