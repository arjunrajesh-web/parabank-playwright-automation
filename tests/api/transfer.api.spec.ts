import { test, expect } from '../../fixtures/apiFixture';

test.describe('API - Transfer and new account', () => {
  test('API-03 create savings account', async ({ api, customer }) => {
    const res = await api.createAccount(customer.id, 1, customer.firstAccountId);
    expect(res.status()).toBe(200);
    const account = await res.json();
    expect(account.id).toBeGreaterThan(0);
    expect(account.customerId).toBe(customer.id);
  });

  test('API-03 transfer changes both balances', async ({ api, customer }) => {
    // second account
    const createRes = await api.createAccount(customer.id, 1, customer.firstAccountId);
    const newAccount = await createRes.json();
    const fromId = customer.firstAccountId;
    const toId = newAccount.id;

    const fromBefore = (await (await api.getAccount(fromId)).json()).balance;
    const toBefore = (await (await api.getAccount(toId)).json()).balance;

    const amount = 10;
    const res = await api.transfer(fromId, toId, amount);
    expect(res.status()).toBe(200);

    const fromAfter = (await (await api.getAccount(fromId)).json()).balance;
    const toAfter = (await (await api.getAccount(toId)).json()).balance;
    expect(fromAfter).toBeCloseTo(fromBefore - amount, 2);
    expect(toAfter).toBeCloseTo(toBefore + amount, 2);
  });

  test('API-03 transfer appears in transactions', async ({ api, customer }) => {
    const createRes = await api.createAccount(customer.id, 0, customer.firstAccountId);
    const toId = (await createRes.json()).id;

    await api.transfer(customer.firstAccountId, toId, 5);

    const res = await api.getTransactions(toId);
    expect(res.status()).toBe(200);
    const transactions = await res.json();
    expect(transactions.some((t: any) => t.amount === 5)).toBe(true);
  });
});