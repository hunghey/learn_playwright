import dotenv from 'dotenv';
import { test, expect } from './base.test';

dotenv.config();

const VALID_USER = process.env.TEST_USER || 'standard_user';
const VALID_PASSWORD = process.env.TEST_PASSWORD || 'secret_sauce';

test.describe('Sauce Demo Login Page Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page before each test
    await loginPage.goto();
    await loginPage.waitForElement(loginPage.usernameInput);
  });

  test('TC01: Login with valid credentials should navigate to inventory', async ({
    loginPage,
    inventoryPage,
  }) => {
    // Act
    await loginPage.login(VALID_USER, VALID_PASSWORD);

    // Assert
    await inventoryPage.waitForTimeout(2000); // Wait for page to load
    const isInventoryLoaded = await inventoryPage.isInventoryPageLoaded();
    expect(isInventoryLoaded).toBe(true);

    const productCount = await inventoryPage.getInventoryItemCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('TC02: Login with invalid username should show error message', async ({ loginPage }) => {
    // Arrange
    const invalidUsername = 'invalid_user';
    const validPassword = VALID_PASSWORD;

    // Act
    await loginPage.login(invalidUsername, validPassword);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageDisplayed();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username and password do not match');
  });

  test('TC03: Login with invalid password should show error message', async ({ loginPage }) => {
    // Arrange
    const validUsername = VALID_USER;
    const invalidPassword = 'wrong_password';

    // Act
    await loginPage.login(validUsername, invalidPassword);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageDisplayed();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username and password do not match');
  });

  test('TC04: Login with empty username field should show error', async ({ loginPage }) => {
    // Arrange - leave username empty
    const emptyUsername = '';
    const validPassword = VALID_PASSWORD;

    // Act
    await loginPage.login(emptyUsername, validPassword);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageDisplayed();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username is required');
  });

  test('TC05: Login with empty password field should show error', async ({ loginPage }) => {
    // Arrange - leave password empty
    const validUsername = VALID_USER;
    const emptyPassword = '';

    // Act
    await loginPage.login(validUsername, emptyPassword);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageDisplayed();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Password is required');
  });

  test('TC06: Login with both fields empty should show error', async ({ loginPage }) => {
    // Arrange
    const emptyUsername = '';
    const emptyPassword = '';

    // Act
    await loginPage.login(emptyUsername, emptyPassword);

    // Assert
    const isErrorVisible = await loginPage.isErrorMessageDisplayed();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username is required');
  });

  test('TC07: Username field should be cleared properly', async ({ loginPage }) => {
    // Arrange
    const testUsername = 'test_user';
    await loginPage.fill(loginPage.usernameInput, testUsername);

    // Act
    await loginPage.clear(loginPage.usernameInput);

    // Assert
    const isEmpty = await loginPage.isUsernameEmpty();
    expect(isEmpty).toBe(true);
  });

  test('TC08: Password field should be cleared properly', async ({ loginPage }) => {
    // Arrange
    const testPassword = 'test_password';
    await loginPage.fill(loginPage.passwordInput, testPassword);

    // Act
    await loginPage.clear(loginPage.passwordInput);

    // Assert
    const isEmpty = await loginPage.isPasswordEmpty();
    expect(isEmpty).toBe(true);
  });

  test('TC09: Login page should be loaded with all elements visible', async ({ loginPage }) => {
    // Act & Assert
    const isLoginPageLoaded = await loginPage.isLoginPageLoaded();
    expect(isLoginPageLoaded).toBe(true);

    const isUsernameInputVisible = await loginPage.isVisible(loginPage.usernameInput);
    expect(isUsernameInputVisible).toBe(true);

    const isPasswordInputVisible = await loginPage.isVisible(loginPage.passwordInput);
    expect(isPasswordInputVisible).toBe(true);
  });

  test('TC10: Verify login button text', async ({ loginPage }) => {
    // Act
    const buttonText = await loginPage.getAttribute('#login-button', 'value');

    // Assert
    expect(buttonText).toBe('Login');
  });
});
