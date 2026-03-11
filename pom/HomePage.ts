import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.amazon.fr');
  }

  async acceptCookies() {
    const acceptCookiesButton = this.page.locator('#sp-cc-accept');
    if (await acceptCookiesButton.isVisible()) {
      await acceptCookiesButton.click();
    }
  }

  async searchProduct(productName: string) {
    await this.page.fill('#twotabsearchtextbox', productName);
    await this.page.press('#twotabsearchtextbox', 'Enter');
  }
}