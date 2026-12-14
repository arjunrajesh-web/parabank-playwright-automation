import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class OpenAccountPage extends BasePage {
  async open() {
    await this.clickMenu('Open New Account');
  }

  async openAccount(type: 'CHECKING' | 'SAVINGS', fromId?: string) {
    await this.page.locator('#type').selectOption(type);
    await this.waitForOptions('#fromAccountId');
    if (fromId) await this.page.locator('#fromAccountId').selectOption(fromId);
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
  }

  // the id is filled in by AJAX, so wait until it is actually a number
  async getNewAccountId(): Promise<string> {
    const idLink = this.page.locator('#newAccountId');
    await expect(idLink).toHaveText(/^\s*\d+\s*$/);
    return (await idLink.textContent())!.trim();
  }
}
