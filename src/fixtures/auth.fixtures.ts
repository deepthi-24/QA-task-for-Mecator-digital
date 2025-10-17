import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
type Fixtures = {
  loggedIn: void };
  
export const test = base.extend<Fixtures>({
  // Logs in once per test file 
  loggedIn: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(process.env.SAUCE_USERNAME ?? 'standard_user',
                      process.env.SAUCE_PASSWORD ?? 'secret_sauce');
    await login.assertLoggedIn();
    await use();
  },
});
export const expectEx = expect;

