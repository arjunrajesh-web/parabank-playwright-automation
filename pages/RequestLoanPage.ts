import { BasePage } from './BasePage';

export class RequestLoanPage extends BasePage {
  async open() {
    await this.clickMenu('Request Loan');
    await this.page.locator('#fromAccountId option').first().waitFor({ state: 'attached' });
  }

  async apply(amount: string, downPayment: string) {
    await this.page.fill('#amount', amount);
    await this.page.fill('#downPayment', downPayment);
    await this.page.getByRole('button', { name: 'Apply Now' }).click();
  }

  loanStatus() {
    return this.page.locator('#loanStatus');
  }
}