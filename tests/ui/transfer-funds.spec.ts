import { test, expect } from '../../fixtures/baseFixture';
import { MESSAGES } from '../../utils/constants';
import { invalidAmounts } from '../../test-Data/negativeData';

test.describe('Transfer Funds', () => {
  test('TRF-01 valid transfer between own accounts @smoke', async ({
    page, openAccountPage, accountsPage, transferPage, user,
  }) => {
    // open a second account so there are two
    await openAccountPage.open();
    await openAccountPage.openAccount('SAVINGS');
    await expect(page.getByText(MESSAGES.accountOpened)).toBeVisible();
    const toId = await openAccountPage.getNewAccountId();

    // balances before
    await accountsPage.open();
    const fromId = (await accountsPage.getAccountIds()).find((id) => id !== toId);
    if (!fromId) throw new Error('user should have an original account besides the new one');
    const fromBefore = await accountsPage.getBalance(fromId);
    const toBefore = await accountsPage.getBalance(toId);

    // transfer
    const amount = 10;
    await transferPage.open();
    await transferPage.transfer(String(amount), fromId, toId);
    await expect(page.getByText(MESSAGES.transferComplete)).toBeVisible();

    // balances after
    await accountsPage.open();
    expect(await accountsPage.getBalance(fromId)).toBeCloseTo(fromBefore - amount, 2);
    expect(await accountsPage.getBalance(toId)).toBeCloseTo(toBefore + amount, 2);
  });
});

test.describe('Transfer Funds - negative', () => {
  for (const data of invalidAmounts) {
    test(`TRF-04/05 ${data.name}`, async ({ page, transferPage, user }) => {
      await transferPage.open();
      await transferPage.transfer(data.amount);
      await expect(page.getByText(MESSAGES.transferComplete)).not.toBeVisible();
      await expect(page.locator('.error').filter({ visible: true }).first()).toBeVisible();
    });
  }
});