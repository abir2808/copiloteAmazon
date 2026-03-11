import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goToCart() {
    await this.page.click('#sw-gtc');
  }

  async verifyProductInCart() {
    const cartItem = this.page.locator('.sc-list-item');
    await cartItem.waitFor({ state: 'visible' });
  }

  async proceedToCheckout() {
    const proceedToCheckoutButton = this.page.locator('input[name="proceedToRetailCheckout"]');
    await proceedToCheckoutButton.click();
  }
}