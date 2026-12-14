import { Page, Response } from '@playwright/test';

const RATE_LIMIT_MESSAGE =
  'ParaBank (Cloudflare) is rate-limiting this IP (Error 1015). ' +
  'This is not a test failure: wait several minutes before running the suite again.';

export class BasePage {
  constructor(protected readonly page: Page) {}

  // path is relative to baseURL, e.g. 'register.htm'
  async goto(path: string) {
    const response = await this.page.goto(path);
    await this.assertNotRateLimited(response);
  }

  async clickMenu(name: string) {
    await this.page.getByRole('link', { name, exact: true }).click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.assertNotRateLimited();
  }

  async logout() {
    await this.clickMenu('Log Out');
  }

  // Fail at once with a clear message instead of timing out on a missing locator
  // when Cloudflare serves its "You are being rate limited" page (HTTP 429).
  protected async assertNotRateLimited(response?: Response | null) {
    const blocked =
      response?.status() === 429 ||
      (await this.page.getByRole('heading', { name: 'You are being rate limited' }).isVisible());
    if (blocked) throw new Error(RATE_LIMIT_MESSAGE);
  }

  // account <select>s are filled by AJAX after the page loads
  protected async waitForOptions(selector: string) {
    await this.page.locator(`${selector} option`).first().waitFor({ state: 'attached' });
  }
}
