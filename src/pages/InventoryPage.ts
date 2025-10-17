import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly items: Locator;
  readonly prices: Locator;
  readonly addButtons: Locator;
  readonly cartLink: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.prices = page.locator('.inventory_item_price');
    this.addButtons = page.locator('.inventory_item .btn_inventory');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortSelect = page.locator('[data-test="product_sort_container"]');
  }

  async waitForLoaded() {
    await expect(this.items.first()).toBeVisible();
  }

  async getAllPrices(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '').trim()));
  }

  async getItemNameByIndex(i: number): Promise<string> {
    return this.items.nth(i).locator('.inventory_item_name').textContent() as Promise<string>;
  }

  async addItemByIndex(i: number) {
    await this.addButtons.nth(i).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }
}
