import { BasePage } from './BasePage';

export class FindTransactionsPage extends BasePage {
  async open() {
    await this.clickMenu('Find Transactions');
    await this.page.locator('#accountId option').first().waitFor({ state: 'attached' });
  }

  async selectAccount(accountId: string) {
    await this.page.locator('#accountId').selectOption(accountId);
  }

  async findById(transactionId: string) {
    await this.page.fill('#transactionId', transactionId);
    await this.page.locator('#findById').click();
  }

  async findByDate(date: string) {
    await this.page.fill('#transactionDate', date);
    await this.page.locator('#findByDate').click();
  }

  async findByDateRange(from: string, to: string) {
    await this.page.fill('#fromDate', from);
    await this.page.fill('#toDate', to);
    await this.page.locator('#findByDateRange').click();
  }

  async findByAmount(amount: string) {
    await this.page.fill('#amount', amount);
    await this.page.locator('#findByAmount').click();
  }

  resultsTable() {
    return this.page.locator('#transactionTable');
  }
}