import { Page } from '@playwright/test';
import BasePage, { shortTime } from './base.page';

/**
 * UploadPage - Page Object for file upload functionality
 * Handles file uploads with native dialog support
 */
export class UploadPage extends BasePage {
  // Selectors adjusted for https://the-internet.herokuapp.com/upload
  // Using XPath so it's explicit and robust against minor DOM changes
  readonly fileInput = 'xpath=//input[@id="file-upload"]';
  readonly uploadButton = 'xpath=//input[@id="file-submit"]';
  readonly fileNameDisplay = 'xpath=//div[@id="uploaded-files"]';
  readonly successMessage = 'xpath=//h3[text()="File Uploaded!"]';
  readonly errorMessage = 'xpath=//div[contains(@class,"error") or contains(@class,"flash")]';
  // legacy/optional selectors
  readonly dropZone = 'xpath=//div[contains(@class,"dropzone") or @id="drop-zone"]';
  readonly uploadStatus = 'xpath=//div[@id="uploaded-files"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to upload page
   */
  async goto(): Promise<void> {
    await super.goto("https://the-internet.herokuapp.com/upload ");
  }

  /**
   * Upload file using input element (hidden file input)
   * This method sets the file path directly without opening native dialog
   */
  async uploadFileViaInput(filePath: string): Promise<void> {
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
   * Handle native file dialog - opens file picker and waits for file selection
   * Returns the file dialog handler for manual interaction
   */
  async openFileDialog(): Promise<void> {
    const fileInput = this.page.locator(this.fileInput);
    await fileInput.click();
  }

  /**
   * Upload file via native dialog (programmatic approach)
   * Watches for the native dialog and sets file automatically
   */
  async uploadViaFileDialog(filePath: string): Promise<void> {
    // Wait for and handle the native file picker dialog
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      // Trigger the file input click - use locator click to open native dialog
      this.page.locator(this.fileInput).click(),
    ]);
    await fileChooser.setFiles(filePath);
  }

  /**
   * Upload file via drag and drop
   */
  async uploadViaDragDrop(filePath: string): Promise<void> {
    const dropZone = this.page.locator(this.dropZone);
    await dropZone.setInputFiles(filePath);
  }

  /**
   * Get uploaded file name display
   */
  async getUploadedFileName(): Promise<string | null> {
    return this.getText(this.fileNameDisplay);
  }

  /**
   * Get success message
   */
  async getSuccessMessage(): Promise<string | null> {
    return this.getText(this.successMessage);
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorMessage);
  }

  /**
   * Check if upload was successful
   */
  async isUploadSuccessful(): Promise<boolean> {
    return this.isVisible(this.successMessage);
  }

  /**
   * Check if upload has error
   */
  async isUploadError(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }

  /**
   * Wait for upload to complete
   */
  async waitForUploadComplete(timeout: number = shortTime): Promise<void> {
    await this.waitForElement(this.uploadStatus, timeout);
  }

  /**
   * Click upload button to submit file
   */
  async clickUploadButton(): Promise<void> {
    await this.click(this.uploadButton);
  }

  /**
   * Get file input element count (for multiple file input support)
   */
  async canUploadMultipleFiles(): Promise<boolean> {
    const fileInput = this.page.locator(this.fileInput);
    const multiple = await fileInput.getAttribute('multiple');
    return multiple !== null;
  }
}

export default UploadPage;
