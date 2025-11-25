import { Page, Download } from '@playwright/test';
import BasePage, { longTime } from './base.page';
import fs from 'fs';
import path from 'path';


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
  readonly downloadBtn = 'xpath=//span[contains(text(),"Download All")]';
  readonly downloadLinkLoader = 'xpath=//span[contains(text(),"Download All")]/ancestor::span/following-sibling::span';
  readonly expirationTime =
    'xpath=//div[contains(text(),"expires") or contains(@class,"expiration")]';
  readonly successMessage = 'xpath=//div[contains(@class,"success") or contains(text(),"Success")]';
  readonly errorMessage = 'xpath=//div[contains(@class,"error") or contains(text(),"Error")]';
  readonly fileSize = 'xpath=//div[contains(text(),"KB") or contains(text(),"MB")]';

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
   * Check if upload was successful
   */
  async isUploadSuccessful(timeout: number = longTime): Promise<boolean> {
    return this.isVisible(this.fileLink, timeout);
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

  async waitUntilLoaderDownload(timeout: number = 30000): Promise<void> {
    await this.page.locator(this.downloadLinkLoader).waitFor({
      state: 'hidden',
      timeout,
    });
  }

  /**
   * confare file size
   */
  async checkFilesize(): Promise<number | undefined> {
    const fileSize = await this.page.locator(this.fileSize).innerText();
    const match = fileSize.match(/^(.+?)\s*(KB|MB|GB)$/i);
    return parseFloat(match?.[1] ?? "0");
  }

  async triggerDownload(): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.click(this.downloadBtn),
    ]);
    const downloadDir = path.join(process.cwd(), 'test-results/downloads');
    // const finalPath = path.join(downloadDir, expectedFileName);
    if (!fs.existsSync(downloadDir)) {
      fs.mkdirSync(downloadDir, { recursive: true });
    }

    const fileName = await download.suggestedFilename();
    const finalPath = `${downloadDir}/${fileName}`;

    // Lưu file xuống local (fix lỗi)
    await download.saveAs(finalPath);
    return download;
  }
}

export default FileioPage;
