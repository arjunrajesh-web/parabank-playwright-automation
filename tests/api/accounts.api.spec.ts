import { test, expect } from '../../fixtures/apiFixture';

test.describe('API - Accounts', () => {
  test('API-01 login returns the customer', async ({ api, user }) => {
    const res = await api.login(user.username, user.password);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBeGreaterThan(0);
    expect(body.firstName).toBe(user.firstName);
  });

  test('API-01 get customer accounts', async ({ api, customer }) => {
    const res = await api.getCustomerAccounts(customer.id);
    expect(res.status()).toBe(200);
    const accounts = await res.json();
    expect(Array.isArray(accounts)).toBe(true);
    expect(accounts.length).toBeGreaterThan(0);
    expect(accounts[0]).toHaveProperty('id');
    expect(accounts[0]).toHaveProperty('balance');
    expect(accounts[0]).toHaveProperty('type');
  });

  test('API-02 get account by id', async ({ api, customer }) => {
    const res = await api.getAccount(customer.firstAccountId);
    expect(res.status()).toBe(200);
    const account = await res.json();
    expect(account.id).toBe(customer.firstAccountId);
    expect(account.customerId).toBe(customer.id);
  });

  test('API-04 invalid account id returns an error', async ({ api }) => {
    const res = await api.getAccount(99999999);
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });

  test('API-04 login with wrong password returns an error', async ({ api, user }) => {
    const res = await api.login(user.username, 'WrongPass@1');
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });
});