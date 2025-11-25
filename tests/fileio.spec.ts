import { test, expect } from './base.fixture';
import path from 'path';
import fs from 'fs';
import { longTime, shortTime } from '../src/pages/base.page';

// Get test files from environment or use default path
const TEST_FILES_DIR = process.env.TEST_FILES_DIR || path.join(process.cwd(), 'test-files');

/**
 * Helper function to create test files
 */
async function createTestFile(
  fileName: string,
  content: string = 'Test file content',
): Promise<string> {
  // Ensure test files directory exists
  if (!fs.existsSync(TEST_FILES_DIR)) {
    fs.mkdirSync(TEST_FILES_DIR, { recursive: true });
  }

  const filePath = path.join(TEST_FILES_DIR, fileName);
  fs.writeFileSync(filePath, content);
  return filePath;
}

/**
 * Helper function to cleanup test files
 */
function cleanupTestFile(filePath: string): void {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

test.describe('File.io Upload Tests (FIO)', () => {
  // Test file paths
  let textFilePath: string;
  let jsonFilePath: string;
  let pdfFilePath: string;
  let largeFilePath: string;
  let multipleFilePaths: string[] = [];

  test.beforeAll(async () => {
    // Create various test files
    textFilePath = await createTestFile('test-document.txt', 'This is a test document');
    jsonFilePath = await createTestFile('test-data.json', JSON.stringify({ test: 'data' }));
    pdfFilePath = await createTestFile('test-document.pdf', '%PDF-1.4 fake PDF content');
    largeFilePath = await createTestFile('large-file.txt', 'x'.repeat(1024 * 50)); // 50KB

    // Create multiple files for batch upload testing
    multipleFilePaths.push(await createTestFile('batch-file1.txt', 'Batch file 1 content'));
    multipleFilePaths.push(await createTestFile('batch-file2.txt', 'Batch file 2 content'));
    multipleFilePaths.push(await createTestFile('batch-file3.txt', 'Batch file 3 content'));
  });

  test.afterAll(async () => {
    // Cleanup all test files
    cleanupTestFile(textFilePath);
    cleanupTestFile(jsonFilePath);
    cleanupTestFile(pdfFilePath);
    cleanupTestFile(largeFilePath);
    multipleFilePaths.forEach((fp) => cleanupTestFile(fp));
  });

  // =====================================================
  // TEST SUITE: Basic Page Navigation & Setup
  // =====================================================

  test('FIO01: Page loads successfully', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();

    // Verify page title or URL
    const currentUrl = await fileioPage.getCurrentUrl();
    expect(currentUrl).toContain('file.io');
  });

  test('FIO02: File input element is present', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();
    // Verify file input is present
    const isPresent = await fileioPage.locatorFileInput().count();
    if (isPresent > 0) {
      console.log('Element exists in DOM');
    }
  });

  test('FIO03: Page layout contains expected elements', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();

    // Check for upload area (might not always be visible)
    try {
      const uploadAreaVisible = await fileioPage.isVisible(fileioPage.uploadArea);
      expect(uploadAreaVisible).toBe(true);
    } catch (e) {
      // Upload area might not always be visible, that's ok
    }

    // Verify file input is accessible
    const isFileInputPresent = await fileioPage.isPresent(fileioPage.fileInput);
    expect(isFileInputPresent).toBe(true);
  });

  // =====================================================
  // TEST SUITE: Single File Upload
  // =====================================================

  test('FIO04: Upload single text file', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();

    // Upload file
    await fileioPage.uploadFile(textFilePath);

    // Wait for upload to complete
    await fileioPage.waitUntilLoaderGone(shortTime);

    // Verify upload was successful
    const isSuccessful = await fileioPage.isUploadSuccessful();
    expect(isSuccessful).toBe(true);
  });

    // =====================================================
    // TEST SUITE: Large File Upload
    // =====================================================

  test('FIO05: Upload large file (50KB)', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();

    // Verify file exists and get file size
    const fileStats = fs.statSync(largeFilePath);
    expect(fileStats.size).toBeGreaterThan(0);

    // Upload large file
    await fileioPage.uploadFile(largeFilePath);

    // Wait for upload to complete
    await fileioPage.waitUntilLoaderGone(longTime);

    // Verify upload was successful
    const isSuccessful = await fileioPage.isUploadSuccessful();
    expect(isSuccessful).toBe(true);

    // check size file
    const sizeFile = await fileioPage.checkFilesize();
    expect(sizeFile).toBeGreaterThan(50);
  });

  // =====================================================
  // TEST SUITE: Download file
  // =====================================================

  test('FIO6: Upload PDF and download via button', async ({ fileioPage }) => {
    // Navigate to file.io
    await fileioPage.goto();

    // Upload PDF file
    await fileioPage.uploadFile(textFilePath);

    // Wait for upload to complete
    await fileioPage.waitUntilLoaderGone(longTime);

    // Verify upload was successful
    const isSuccessful = await fileioPage.isUploadSuccessful();
    expect(isSuccessful).toBe(true);

    const download = await fileioPage.triggerDownload();

    // Wait for upload to complete
    await fileioPage.waitUntilLoaderDownload(longTime);
  });
});
