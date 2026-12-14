import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { OpenAccountPage } from '../pages/OpenAccountPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { BillPayPage } from '../pages/BillPayPage';
import { FindTransactionsPage } from '../pages/FindTransactionsPage';
import { UpdateProfilePage } from '../pages/UpdateProfilePage';
import { RequestLoanPage } from '../pages/RequestLoanPage';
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
  findTransPage: FindTransactionsPage;
  profilePage: UpdateProfilePage;
  loanPage: RequestLoanPage;
  user: User; // a freshly registered (and logged-in) user
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  registerPage: async ({ page }, use) => { await use(new RegisterPage(page)); },
  accountsPage: async ({ page }, use) => { await use(new AccountsOverviewPage(page)); },
  openAccountPage: async ({ page }, use) => { await use(new OpenAccountPage(page)); },
  transferPage: async ({ page }, use) => { await use(new TransferFundsPage(page)); },
  billPayPage: async ({ page }, use) => { await use(new BillPayPage(page)); },
  findTransPage: async ({ page }, use) => { await use(new FindTransactionsPage(page)); },
  profilePage: async ({ page }, use) => { await use(new UpdateProfilePage(page)); },
  loanPage: async ({ page }, use) => { await use(new RequestLoanPage(page)); },

  user: async ({ page, registerPage }, use) => {
    const newUser = generateUser();
    await registerPage.open();
    await registerPage.register(newUser);
    await expect(page.getByText(MESSAGES.registerSuccess)).toBeVisible();
    await use(newUser);
  },
});

export { expect };