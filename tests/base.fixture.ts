import { test as base } from '@playwright/test';
import LoginPage from '../src/pages/login.page';
import InventoryPage from '../src/pages/inventory.page';
import UploadPage from '../src/pages/upload.page';
import FileioPage from '../src/pages/fileio.page';

// Extend base test to include common pages
type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  uploadPage: UploadPage;
  fileioPage: FileioPage;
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
  uploadPage: async ({ page }, use) => {
    const uploadPage = new UploadPage(page);
    await use(uploadPage);
  },
  fileioPage: async ({ page }, use) => {
    const fileioPage = new FileioPage(page);
    await use(fileioPage);
  },
});

// Export expect for convenience
export { expect } from '@playwright/test';
