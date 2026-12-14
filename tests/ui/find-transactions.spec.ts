import { test, expect } from '../../fixtures/apiFixture';
import { daysFromToday } from '../../utils/helper';

test.describe('Find Transactions', () => {
  let accountId: string;
  let transactionId: string;

  test.beforeEach(async ({ api, customer }) => {
    accountId = String(customer.firstAccountId);
    const payRes = await api.billPay(customer.firstAccountId, 25);   // creates a 25.00 transaction
    expect(payRes.status(), 'bill payment setup failed').toBe(200);

    // the transaction can take a moment to show up in the list
    let transactions: { id: number }[] = [];
    await expect
      .poll(async () => {
        transactions = await (await api.getTransactions(customer.firstAccountId)).json();
        return transactions.length;
      }, { message: 'bill payment transaction never appeared' })
      .toBeGreaterThan(0);
    transactionId = String(transactions[0].id);
  });

  test('FND-01 find by transaction id', async ({ findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findById(transactionId);
    await expect(findTransPage.resultsTable()).toBeVisible();
    await expect(findTransPage.resultsTable()).toContainText('Bill Payment');
  });

  test('FND-02 find by date', async ({ findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findByDate(daysFromToday(0));
    await expect(findTransPage.resultsTable()).toBeVisible();
  });

  test('FND-03 find by date range', async ({ findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findByDateRange(daysFromToday(-1), daysFromToday(1));
    await expect(findTransPage.resultsTable()).toBeVisible();
  });

  test('FND-04 find by amount', async ({ findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findByAmount('25');
    await expect(findTransPage.resultsTable()).toBeVisible();
    await expect(findTransPage.resultsTable()).toContainText('25.00');
  });

  test('FND-05 invalid transaction id shows error', async ({ page, findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findById('abc');
    await expect(page.locator('.error').filter({ visible: true }).first()).toBeVisible();
  });

  test('FND-06 unknown transaction id shows no results', async ({ page, findTransPage }) => {
    await findTransPage.open();
    await findTransPage.selectAccount(accountId);
    await findTransPage.findById('99999999');
    // ParaBank is inconsistent here: it shows either "Transaction Results" with an empty
    // table or "Error! An internal error has occurred". Either way, no transaction is found.
    const resultsHeading = page.getByRole('heading', { name: 'Transaction Results' });
    const errorHeading = page.getByRole('heading', { name: 'Error!' });
    await expect(resultsHeading.or(errorHeading)).toBeVisible();
    await expect(findTransPage.resultsTable().locator('tbody tr').filter({ visible: true })).toHaveCount(0);
  });
});