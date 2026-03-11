import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async addToCart() {
    const addToCartButton = this.page.getByRole('button', { name: 'Add to basket', exact: true });
    await addToCartButton.click();
  }

  async verifyProductPageVisible() {
    await this.page.locator('#productTitle').waitFor({ state: 'visible' });
  }
}