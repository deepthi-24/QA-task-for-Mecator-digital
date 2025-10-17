import { test, expectEx } from '../src/fixtures/auth.fixtures';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import {pickByRank } from '../src/utils/price';

test('add highest priced item to cart and verify', async ({ page, loggedIn }) => {
  const order = 'desc';
  const rank = 1;
  const count = 1;

  const inventory = new InventoryPage(page);
  const prices = await inventory.getAllPrices();
  const indexes = pickByRank(prices, rank, count, order);
  

  const expectedNames: string[] = [];
  for (const i of indexes) {
    expectedNames.push(await inventory.getItemNameByIndex(i));
    await inventory.addItemByIndex(i);
  }

  await inventory.goToCart();
  const cart = new CartPage(page);
  await cart.assertItemsCount(count);

  const namesInCart = await cart.getCartItemNames();
  for (const name of expectedNames) expectEx(namesInCart).toContain(name);
  await page.screenshot( {path: 'test-results/add-highest-price-to-cart.png'});
 
  
});
