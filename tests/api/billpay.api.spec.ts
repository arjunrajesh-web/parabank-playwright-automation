import { test, expect } from '../../fixtures/apiFixture';

test.describe('API - Bill Pay', () => {
  test('API-05 bill payment succeeds', async ({ api, customer }) => {
    const res = await api.billPay(customer.firstAccountId, 25);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.payeeName).toBe('Electric Co');
    expect(body.amount).toBe(25);
    expect(body.accountId).toBe(customer.firstAccountId);
  });

  test('API-05 bill payment reduces the balance', async ({ api, customer }) => {
    const before = (await (await api.getAccount(customer.firstAccountId)).json()).balance;
    await api.billPay(customer.firstAccountId, 25);
    const after = (await (await api.getAccount(customer.firstAccountId)).json()).balance;
    expect(after).toBeCloseTo(before - 25, 2);
  });
});