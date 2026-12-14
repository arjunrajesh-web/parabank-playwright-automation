import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { OpenAccountPage } from '../pages/OpenAccountPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { BillPayPage } from '../pages/BillPayPage';
import { generateUser } from '../utils/dataGenerator';
import { MESSAGES } from '../utils/constants';
import { User } from '../types';

type Fixtures = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  accountsPage: AccountsOverviewPage;
  openAccountPage: OpenAccountPage;
  transferPage: TransferFundsPage;
  billPayPage: BillPayPage;
  user: User; // a freshly registered (and logged-in) user
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  accountsPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },
  openAccountPage: async ({ page }, use) => {
    await use(new OpenAccountPage(page));
  },
  transferPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },
  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },

  user: async ({ page, registerPage }, use) => {
    const newUser = generateUser();
    await registerPage.open();
    await registerPage.register(newUser);
    // the public demo server is often slow to answer the registration POST
    await expect(page.getByText(MESSAGES.registerSuccess)).toBeVisible({ timeout: 30_000 });
    await use(newUser);
  },
});

export { expect };