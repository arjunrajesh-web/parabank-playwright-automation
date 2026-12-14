import { BasePage } from './BasePage';
import { User } from '../types';

export class RegisterPage extends BasePage {
  async open() {
    await this.goto('register.htm');
  }

  async fillForm(u: User) {
    await this.page.fill('[id="customer.firstName"]', u.firstName);
    await this.page.fill('[id="customer.lastName"]', u.lastName);
    await this.page.fill('[id="customer.address.street"]', u.address);
    await this.page.fill('[id="customer.address.city"]', u.city);
    await this.page.fill('[id="customer.address.state"]', u.state);
    await this.page.fill('[id="customer.address.zipCode"]', u.zipCode);
    await this.page.fill('[id="customer.phoneNumber"]', u.phone);
    await this.page.fill('[id="customer.ssn"]', u.ssn);
    await this.page.fill('[id="customer.username"]', u.username);
    await this.page.fill('[id="customer.password"]', u.password);
    await this.page.fill('#repeatedPassword', u.password);
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Register' }).click();
  }

  async register(u: User) {
    await this.fillForm(u);
    await this.submit();
  }
}