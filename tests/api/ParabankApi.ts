import { APIRequestContext, APIResponse } from '@playwright/test';

// BASE_URL ends with "/" for the UI tests; strip it so we don't build ".../parabank//services"
const BASE = (process.env.BASE_URL ?? 'https://parabank.parasoft.com/parabank').replace(/\/+$/, '');
const BANK = `${BASE}/services/bank`;
const headers = { Accept: 'application/json' };

export interface Payee {
  name: string;
  address: { street: string; city: string; state: string; zipCode: string };
  phoneNumber: string;
  accountNumber: string;
}

export const defaultPayee: Payee = {
  name: 'Electric Co',
  address: { street: '1 Power St', city: 'Kochi', state: 'Kerala', zipCode: '682001' },
  phoneNumber: '9876543210',
  accountNumber: '12345',
};

export class ParabankApi {
  constructor(private request: APIRequestContext) {}

  login(username: string, password: string): Promise<APIResponse> {
    return this.request.get(
      `${BANK}/login/${encodeURIComponent(username)}/${encodeURIComponent(password)}`,
      { headers },
    );
  }

  getCustomerAccounts(customerId: number): Promise<APIResponse> {
    return this.request.get(`${BANK}/customers/${customerId}/accounts`, { headers });
  }

  getAccount(accountId: number | string): Promise<APIResponse> {
    return this.request.get(`${BANK}/accounts/${accountId}`, { headers });
  }

  getTransactions(accountId: number | string): Promise<APIResponse> {
    return this.request.get(`${BANK}/accounts/${accountId}/transactions`, { headers });
  }

  // newAccountType: 0 = CHECKING, 1 = SAVINGS
  createAccount(customerId: number, newAccountType: 0 | 1, fromAccountId: number): Promise<APIResponse> {
    return this.request.post(`${BANK}/createAccount`, {
      headers,
      params: { customerId, newAccountType, fromAccountId },
    });
  }

  transfer(fromAccountId: number, toAccountId: number, amount: number): Promise<APIResponse> {
    return this.request.post(`${BANK}/transfer`, {
      headers,
      params: { fromAccountId, toAccountId, amount },
    });
  }

  billPay(accountId: number, amount: number, payee: Payee = defaultPayee): Promise<APIResponse> {
    return this.request.post(`${BANK}/billpay`, {
      headers,
      params: { accountId, amount },
      data: payee,
    });
  }
}