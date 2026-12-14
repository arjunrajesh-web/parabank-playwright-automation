import { BasePage } from './BasePage';

export interface Payee {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  accountNumber: string;
}

export const DEFAULT_PAYEE: Payee = {
  name: 'Electric Co',
  street: '1 Power St',
  city: 'Kochi',
  state: 'Kerala',
  zipCode: '682001',
  phone: '9876543210',
  accountNumber: '12345',
};

export class BillPayPage extends BasePage {
  async open() {
    await this.clickMenu('Bill Pay');
  }

  async fillPayee(accountNumber = '12345', verifyAccount = '12345') {
    await this.page.fill('input[name="payee.name"]', 'Electric Co');
    await this.page.fill('input[name="payee.address.street"]', '1 Power St');
    await this.page.fill('input[name="payee.address.city"]', 'Kochi');
    await this.page.fill('input[name="payee.address.state"]', 'Kerala');
    await this.page.fill('input[name="payee.address.zipCode"]', '682001');
    await this.page.fill('input[name="payee.phoneNumber"]', '9876543210');
    await this.page.fill('input[name="payee.accountNumber"]', accountNumber);
    await this.page.fill('input[name="verifyAccount"]', verifyAccount);
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Send Payment' }).click();
  }

  async pay(amount: string, verifyAccount = '12345') {
    await this.fillPayee('12345', verifyAccount);
    await this.page.fill('input[name="amount"]', amount);
    await this.submit();
  }}
