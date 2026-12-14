import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export type ProfileFields = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
};

const SELECTORS: Record<keyof ProfileFields, string> = {
  firstName: '[id="customer.firstName"]',
  lastName: '[id="customer.lastName"]',
  address: '[id="customer.address.street"]',
  city: '[id="customer.address.city"]',
  state: '[id="customer.address.state"]',
  zipCode: '[id="customer.address.zipCode"]',
  phone: '[id="customer.phoneNumber"]',
};

export class UpdateProfilePage extends BasePage {
  async open() {
    await this.clickMenu('Update Contact Info');
    // The form renders empty, then AJAX fills in the saved customer details.
    // Typing before that finishes gets overwritten (and empty fields fail validation),
    // so wait until the saved first name is actually in the field.
    await expect(this.page.locator(SELECTORS.firstName)).not.toHaveValue('');
  }

  async update(fields: Partial<ProfileFields>) {
    for (const [key, value] of Object.entries(fields)) {
      await this.page.fill(SELECTORS[key as keyof ProfileFields], value as string);
    }
    await this.page.getByRole('button', { name: 'Update Profile' }).click();
  }

  async getValue(field: keyof ProfileFields): Promise<string> {
    return await this.page.locator(SELECTORS[field]).inputValue();
  }
}