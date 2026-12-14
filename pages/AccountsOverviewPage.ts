import { BasePage } from './BasePage';
import { parseMoney } from '../utils/helper';

export class AccountsOverviewPage extends BasePage {
  async open() {
    await this.clickMenu('Accounts Overview');
    // rows are loaded by AJAX after the table shell renders
    await this.accountRows().first().waitFor();
  }

  // all account rows, excluding the "Total" row
  private accountRows() {
    return this.page.locator('#accountTable tbody tr').filter({
      has: this.page.locator('a[href*="activity.htm"]'),
    });
  }

  // row whose account link is exactly this id (hasText would also match e.g. 135660 for 13566)
  private accountRow(accountId: string) {
    return this.accountRows().filter({
      has: this.page.getByRole('link', { name: accountId, exact: true }),
    });
  }

  async getAccountCount(): Promise<number> {
    return this.accountRows().count();
  }

  async getAccountIds(): Promise<string[]> {
    const ids = await this.accountRows().locator('a').allTextContents();
    return ids.map((id) => id.trim());
  }

  // balance of one account, e.g. getBalance('13566')
  async getBalance(accountId: string): Promise<number> {
    const text = await this.accountRow(accountId).locator('td').nth(1).textContent();
    return parseMoney(text ?? '');
  }

  // sum of all balances shown in the rows
  async getSumOfBalances(): Promise<number> {
    const texts = await this.accountRows().locator('td:nth-child(2)').allTextContents();
    return texts.map(parseMoney).reduce((a, b) => a + b, 0);
  }

  // value shown in the "Total" row
  async getTotalBalance(): Promise<number> {
    const totalRow = this.page.locator('#accountTable tbody tr').filter({ hasText: 'Total' });
    const text = await totalRow.locator('td').nth(1).textContent();
    return parseMoney(text ?? '');
  }
}
