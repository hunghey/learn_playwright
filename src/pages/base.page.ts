import { Page, Locator } from '@playwright/test';

// Common timeout values for waits
export const shortTime = 1000; // 1s
export const longTime = 35000; // 30s

/**
 * BasePage - Base class for all Page Objects
 * Contains common functions for element interaction and waiting
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a given URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Get the current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get the page title
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Fill an input field with text
   */
  async fill(selector: string, text: string): Promise<void> {
    const locator = this.page.locator(selector);
    await locator.fill(text);
  }

  /**
   * Click an element
   */
  async click(selector: string): Promise<void> {
    const locator = this.page.locator(selector);
    await locator.click();
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = shortTime): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector: string, timeout: number = shortTime): Promise<boolean> {
    try {
      await this.page.locator(selector).waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get text content of an element
   */
  async getText(selector: string): Promise<string | null> {
    return this.page.locator(selector).textContent();
  }

  /**
   * Get all text content from elements matching selector
   */
  async getAllText(selector: string): Promise<(string | null)[]> {
    const locators = this.page.locator(selector);
    const count = await locators.count();
    const texts = [];
    for (let i = 0; i < count; i++) {
      texts.push(await locators.nth(i).textContent());
    }
    return texts;
  }

  /**
   * Check if element exists
   */
  async isPresent(selector: string): Promise<boolean> {
    return (await this.page.locator(selector).count()) > 0;
  }

  /**
   * Get attribute value
   */
  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return this.page.locator(selector).getAttribute(attribute);
  }

  /**
   * Type text slowly (useful for detecting keypress events)
   */
  async type(selector: string, text: string): Promise<void> {
    await this.page.locator(selector).type(text);
  }

  /**
   * Clear an input field
   */
  async clear(selector: string): Promise<void> {
    const locator = this.page.locator(selector);
    await locator.clear();
  }

  /**
   * Press a key
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Wait for a condition
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForNavigation();
  }

  /**
   * Get a count of elements matching selector
   */
  async getElementCount(selector: string): Promise<number> {
    return this.page.locator(selector).count();
  }

  /**
   * Hover over an element
   */
  async hover(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  /**
   * Double click an element
   */
  async doubleClick(selector: string): Promise<void> {
    await this.page.locator(selector).dblclick();
  }

  /**
   * Right click an element
   */
  async rightClick(selector: string): Promise<void> {
    await this.page.locator(selector).click({ button: 'right' });
  }

  /**
   * Select option from dropdown
   */
  async selectOption(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  /**
   * Wait for specific timeout
   */
  async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Wait for an element to be visible and clickable
   */
  protected async waitForClickable(locator: Locator, timeout = shortTime) {
    await locator.waitFor({ state: 'visible', timeout });
    await this.page.waitForTimeout(500); // Small stability delay
  }

  /**
   * Safely click an element after ensuring it's clickable
   */
  protected async safeClick(locator: Locator) {
    await this.waitForClickable(locator);
    await locator.click();
  }

  /**
   * Safely fill a text field after ensuring it's visible
   */
  protected async safeFill(locator: Locator, text: string | null) {
    await this.waitForClickable(locator);
    if (text !== null) {
      await locator.fill(text);
    }
  }

  /**
   * Get text content from a locator
   */
  protected async getTextFromLocator(locator: Locator): Promise<string | null> {
    await locator.waitFor({ state: 'visible' });
    return locator.textContent();
  }

  /**
   * Check if locator is visible
   */
  protected async isLocatorVisible(locator: Locator, timeout = shortTime): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }
}

export default BasePage;
