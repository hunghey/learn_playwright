import { Page } from '@playwright/test';
import BasePage from './base.page';

/**
 * FileioPage - Page Object for file.io upload and share functionality
 * https://www.file.io/
 * File.io is a simple file sharing service with automatic expiration
 */
export class FileioPage extends BasePage {
  // XPath selectors for file.io - use specific IDs to avoid ambiguity
  readonly fileInput = 'xpath=//input[@id="select-files-input"]'; // Main file upload input
  readonly folderInput = 'xpath=//input[@id="upload-folder"]'; // Folder upload input (not used)
  readonly uploadArea = 'xpath=//div[contains(@class,"drop-zone") or contains(@class,"upload")]';
  readonly uploadButton = 'xpath=//button[contains(text(),"Upload") or @type="submit"]';
  readonly fileLink = 'xpath=//span[text()="Share"]';
  readonly loadericon = 'xpath=//div[contains(@class,"lw_loading_spinner")]';
  readonly copyButton = 'xpath=//button[contains(text(),"Copy")]';
  readonly downloadLink = 'xpath=//a[contains(@href,"/download") or contains(@href,"/file")]';
  readonly expirationTime =
    'xpath=//div[contains(text(),"expires") or contains(@class,"expiration")]';
  readonly successMessage = 'xpath=//div[contains(@class,"success") or contains(text(),"Success")]';
  readonly errorMessage = 'xpath=//div[contains(@class,"error") or contains(text(),"Error")]';

  constructor(page: Page) {
    super(page);
  }

  locatorFileInput() {
    return this.page.locator(this.fileInput);
  }
  /**
   * Navigate to file.io
   */
  async goto(): Promise<void> {
    await super.goto('https://www.file.io/');
  }

  /**
   * Upload file using file input
   */
  async uploadFile(filePath: string): Promise<void> {
    const fileInput = this.page.locator(this.fileInput);
    await fileInput.setInputFiles(filePath);
  }

  /**
   * Upload multiple files
   */
  async uploadMultipleFiles(filePaths: string[]): Promise<void> {
    const fileInput = this.page.locator(this.fileInput);
    await fileInput.setInputFiles(filePaths);
  }

  /**
   * Wait for file to upload and get the download link
   */
  async waitForUploadAndGetLink(timeout: number = 10000): Promise<string> {
    await this.waitForElement(this.fileLink, timeout);
    const link = await this.getAttribute(this.fileLink, 'value');
    return link || '';
  }

  /**
   * Get the file download link from the link input
   */
  async getDownloadLink(): Promise<string> {
    const link = await this.getAttribute(this.fileLink, 'value');
    return link || '';
  }

  /**
   * Copy the download link to clipboard (click copy button)
   */
  async copyDownloadLink(): Promise<void> {
    await this.click(this.copyButton);
  }

  /**
   * Check if upload was successful
   */
  async isUploadSuccessful(): Promise<boolean> {
    return this.isVisible(this.fileLink);
  }

  /**
   * Get expiration time/info
   */
  async getExpirationInfo(): Promise<string | null> {
    return this.getText(this.expirationTime);
  }

  /**
   * Check if error message appears
   */
  async hasError(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorMessage);
  }

  /**
   * Check if copy button is available
   */
  async isCopyButtonAvailable(): Promise<boolean> {
    return this.isVisible(this.copyButton);
  }

  /**
   * Download the uploaded file from the provided link
   */
  async downloadFile(downloadUrl: string): Promise<void> {
    await this.goto();
    // Navigate directly to the download URL
    await this.page.goto(downloadUrl);
  }

  /**
   * Wait for file link to appear
   */
  async waitForFileLink(timeout: number = 1000): Promise<void> {
    await this.waitForElement(this.fileLink, timeout);
  }

  /**
   * Wait until the loader icon disappears
   */
  async waitUntilLoaderGone(timeout: number = 30000): Promise<void> {
    await this.page.locator(this.loadericon).waitFor({
      state: 'hidden',
      timeout,
    });
  }
}

export default FileioPage;
