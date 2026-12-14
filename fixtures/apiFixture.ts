import { test as base, expect } from './baseFixture';
import { ParabankApi } from '../tests/api/ParabankApi';

type ApiFixtures = {
  api: ParabankApi;
  customer: { id: number; firstAccountId: number };
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new ParabankApi(request));
  },

  // registers through the UI (user fixture), then reads ids through the API
  customer: async ({ api, user }, use) => {
    const loginRes = await api.login(user.username, user.password);
    expect(loginRes.status()).toBe(200);
    const customer = await loginRes.json();

    const accRes = await api.getCustomerAccounts(customer.id);
    expect(accRes.status()).toBe(200);
    const accounts = await accRes.json();

    await use({ id: customer.id, firstAccountId: accounts[0].id });
  },
});

export { expect };