import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async assertItemsCount(n: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(n);
  }

  async getCartItemNames(): Promise<string[]> {
    return this.page.locator('.cart_item .inventory_item_name').allTextContents();
  }
}
