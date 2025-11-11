import { Page } from '@playwright/test';
import BasePage from './base.page';

/**
 * LoginPage - Page Object for Sauce Demo login page
 * https://www.saucedemo.com/
 */
export class LoginPage extends BasePage {
  readonly usernameInput = '[data-test="username"]';
  readonly passwordInput = '[data-test="password"]';
  readonly loginButton = '[id="login-button"]';
  readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await super.goto('https://www.saucedemo.com/');
  }

  /**
   * Login with username and password
   */
  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }

  /**
   * Check if username field is empty
   */
  async isUsernameEmpty(): Promise<boolean> {
    const value = await this.getAttribute(this.usernameInput, 'value');
    return value === '';
  }

  /**
   * Check if password field is empty
   */
  async isPasswordEmpty(): Promise<boolean> {
    const value = await this.getAttribute(this.passwordInput, 'value');
    return value === '';
  }

  /**
   * Check if login page is loaded
   */
  async isLoginPageLoaded(): Promise<boolean> {
    return this.isVisible(this.loginButton);
  }
}

export default LoginPage;
