import { Page } from '@playwright/test';

export class SearchResultsPage {
  constructor(private page: Page) {}

  async selectFirstProduct() {
    const firstProduct = this.page.locator('.a-link-normal.s-no-outline').first();
    await firstProduct.click();
  }

  async verifySearchResultsVisible() {
    await this.page.locator('div.s-main-slot').waitFor({ state: 'visible' });
  }
}