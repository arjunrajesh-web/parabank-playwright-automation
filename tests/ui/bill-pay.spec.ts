import { test, expect } from '../../fixtures/baseFixture';
import { MESSAGES } from '../../utils/constants';

test.describe('Bill Pay', () => {
  test('BIL-01 valid bill payment @smoke', async ({ page, billPayPage, user }) => {
    await billPayPage.open();
    await billPayPage.pay('25');
    await expect(page.getByText(MESSAGES.billPayComplete)).toBeVisible();
  });

  test('BIL-03 empty form shows errors', async ({ page, billPayPage, user }) => {
    await billPayPage.open();
    await billPayPage.submit();
    await expect(page.locator('.error').filter({ visible: true }).first()).toBeVisible();
  });

  test('BIL-04 account numbers mismatch', async ({ page, billPayPage, user }) => {
    await billPayPage.open();
    await billPayPage.pay('25', '99999'); // verify account differs from 12345
    await expect(page.getByText('The account numbers do not match')).toBeVisible();
  });
});