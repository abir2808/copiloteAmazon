import { test, expect } from '@playwright/test';
import { HomePage } from '../pom/HomePage';
import { SearchResultsPage } from '../pom/SearchResultsPage';
import { ProductPage } from '../pom/ProductPage';
import { CartPage } from '../pom/CartPage';

test('Verify the checkout process', async ({ page }) => {
  const homePage = new HomePage(page);
  const searchResultsPage = new SearchResultsPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to amazon.fr and accept cookies
  await homePage.navigate();
  await homePage.acceptCookies();

  // Step 2: Search for a product
  await homePage.searchProduct('baskets');
  await searchResultsPage.verifySearchResultsVisible();

  // Step 3: Select the first product
  await searchResultsPage.selectFirstProduct();
  await productPage.verifyProductPageVisible();

  // Step 4: Add the product to the cart
  await productPage.addToCart();

  // Step 5: Go to the cart and verify the product
  await cartPage.goToCart();
  await cartPage.verifyProductInCart();

  // Step 6: Proceed to checkout
  await cartPage.proceedToCheckout();
});