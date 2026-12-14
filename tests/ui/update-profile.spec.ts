import { test, expect } from '../../fixtures/baseFixture';

test.describe('Update Contact Info', () => {
  test('UPD-01 update profile with valid data', async ({ page, profilePage, user }) => {
    await profilePage.open();
    await profilePage.update({ address: '45 Beach Road', city: 'Thrissur', phone: '9123456780' });
    await expect(page.getByText('Profile Updated')).toBeVisible();
  });

  test('UPD-02 changes persist', async ({ page, profilePage, user }) => {
    await profilePage.open();
    await profilePage.update({ city: 'Kozhikode', zipCode: '673001' });
    // wait for the save to finish before navigating away
    await expect(page.getByText('Profile Updated')).toBeVisible();

    await profilePage.open();
    expect(await profilePage.getValue('city')).toBe('Kozhikode');
    expect(await profilePage.getValue('zipCode')).toBe('673001');
  });

  test('UPD-03 clearing first name shows an error', async ({ page, profilePage, user }) => {
    await profilePage.open();
    await profilePage.update({ firstName: '' });
    await expect(page.locator('.error').filter({ visible: true }).first()).toBeVisible();
  });
});