import { test, expect } from '../../fixtures/baseFixture';
import { generateUser } from '../../utils/dataGenerator';
import { MESSAGES } from '../../utils/constants';
import { requiredRegistrationFields } from '../../test-Data/negativeData';

test.describe('Registration', () => {
  test('REG-01 register with valid data @smoke', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.register(generateUser());
    await expect(page.getByText(MESSAGES.registerSuccess)).toBeVisible();
  });

  test('REG-02 submit empty form shows errors', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.submit();
    await expect(page.locator('.error').first()).toBeVisible();
  });

  test('REG-04 password mismatch', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fillForm(generateUser());
    await page.fill('#repeatedPassword', 'Different@1');
    await registerPage.submit();
    await expect(page.getByText('Passwords did not match')).toBeVisible();
  });

  test('REG-05 duplicate username', async ({ page, registerPage }) => {
    const u = generateUser();
    await registerPage.open();
    await registerPage.register(u);
    await expect(page.getByText(MESSAGES.registerSuccess)).toBeVisible();

    await registerPage.logout();
    await registerPage.open();
    await registerPage.register(u); // same username again
    await expect(page.getByText('This username already exists')).toBeVisible();
  });
});

test.describe('Registration - required fields', () => {
  for (const { field, error } of requiredRegistrationFields) {
    test(`REG-03 ${field} empty shows error`, async ({ page, registerPage }) => {
      const u = { ...generateUser(), [field]: '' };
      await registerPage.open();
      await registerPage.register(u);
      await expect(page.locator('.error', { hasText: error }).first()).toBeVisible();
    });
  }
});