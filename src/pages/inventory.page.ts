import { Page } from '@playwright/test';
import BasePage from './base.page';

/**
 * InventoryPage - Page Object for Sauce Demo inventory/dashboard page
 */
export class InventoryPage extends BasePage {
  readonly inventoryContainer = '[data-test="inventory-container"]';
  readonly inventoryList = '.inventory_list';
  readonly inventoryItem = '.inventory_item';
  readonly logoutButton = '#logout_sidebar_link';
  readonly menuButton = '#react-burger-menu-btn';
  readonly appLogo = '.app_logo';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Check if inventory page is loaded
   */
  async isInventoryPageLoaded(): Promise<boolean> {
    return this.isVisible(this.inventoryContainer);
  }

  /**
   * Get number of inventory items
   */
  async getInventoryItemCount(): Promise<number> {
    return this.getElementCount(this.inventoryItem);
  }

  /**
   * Get first product name
   */
  async getFirstProductName(): Promise<string | null> {
    const selector = '.inventory_item_name';
    return this.getText(selector);
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await this.click(this.menuButton);
    await this.waitForTimeout(500);
    await this.click(this.logoutButton);
  }

  /**
   * Check if logout button exists
   */
  async isLogoutButtonPresent(): Promise<boolean> {
    return this.isPresent(this.logoutButton);
  }
}

export default InventoryPage;
