import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  async open() {
    await this.goto('index.htm');
  }

  async login(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }
}
