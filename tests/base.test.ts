import { test as base } from '@playwright/test';
import LoginPage from '../src/pages/login.page';
import InventoryPage from '../src/pages/inventory.page';

// Extend base test to include common pages
type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

// Declare test fixture with pages
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },
});

// Export expect for convenience
export { expect } from '@playwright/test';
