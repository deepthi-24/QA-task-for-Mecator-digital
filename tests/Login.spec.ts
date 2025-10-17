import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('login with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await login.assertLoggedIn();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

