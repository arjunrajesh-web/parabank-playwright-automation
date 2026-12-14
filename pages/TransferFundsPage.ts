import { BasePage } from './BasePage';

export class TransferFundsPage extends BasePage {
  async open() {
    await this.clickMenu('Transfer Funds');
    // account dropdowns are loaded by AJAX
    await this.page.locator('#fromAccountId option').first().waitFor({ state: 'attached' });
    await this.page.locator('#toAccountId option').first().waitFor({ state: 'attached' });
  }

  async transfer(amount: string, fromId?: string, toId?: string) {
    await this.page.fill('#amount', amount);
    if (fromId) await this.page.locator('#fromAccountId').selectOption(fromId);
    if (toId) await this.page.locator('#toAccountId').selectOption(toId);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}