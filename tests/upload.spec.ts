import { test, expect } from './base.fixture';
import path from 'path';
import fs from 'fs';

// Get test files from environment or use default path
const TEST_FILES_DIR = process.env.TEST_FILES_DIR || path.join(process.cwd(), 'test-files');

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

function cleanupTestFile(filePath: string): void {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

test.describe('File Upload Tests', () => {
  // Create test files before tests
  let testFilePath: string;
  let largeFilePath: string;
  let multipleFilePaths: string[] = [];

  test.beforeAll(async () => {
    // Create test files for upload testing
    testFilePath = await createTestFile('test-document.txt', 'This is a test document for upload');
    largeFilePath = await createTestFile('large-file.txt', 'x'.repeat(1024 * 100)); // 100KB file
    multipleFilePaths.push(await createTestFile('file1.txt', 'Content of file 1'));
    multipleFilePaths.push(await createTestFile('file2.txt', 'Content of file 2'));
  });

  test.afterAll(async () => {
    // Cleanup test files
    cleanupTestFile(testFilePath);
    cleanupTestFile(largeFilePath);
    multipleFilePaths.forEach((fp) => cleanupTestFile(fp));
  });

  test('TU01: Upload file via input element (hidden file input)', async ({ uploadPage }) => {
    // Navigate to upload page
    await uploadPage.goto();

    await uploadPage.uploadFileViaInput(testFilePath);

    await uploadPage.clickUploadButton();

    await uploadPage.waitForUploadComplete();

    const isSuccessful = await uploadPage.isUploadSuccessful();
    expect(isSuccessful).toBe(true);

    const uploadedFileName = await uploadPage.getUploadedFileName();
    expect(uploadedFileName).toContain('test-document.txt');
  });

  //   test('TU02: Upload file via native file dialog', async ({ page }) => {
  //     // This test demonstrates handling native file dialog
  //     // Replace URL with actual application that has file upload

  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     // Handle file chooser - important for native dialogs
  //     const fileChooserPromise = page.waitForEvent('filechooser');

  //     // Switch to iframe and click file input to trigger dialog
  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');
  //         await fileInput.click();

  //         // Get and handle the file chooser
  //         const fileChooser = await fileChooserPromise;
  //         await fileChooser.setFiles(testFilePath);

  //         // Verify file was selected
  //         const fileName = await fileInput.inputValue();
  //         expect(fileName).toContain('test-document.txt');
  //       }
  //     }
  //   });

  //   test('TU03: Upload multiple files', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');

  //         // Set multiple files at once
  //         await fileInput.setInputFiles(multipleFilePaths);

  //         // Note: inputValue() typically shows only the last file in multiple selection
  //         // But all files are actually uploaded internally
  //         const fileName = await fileInput.inputValue();
  //         expect(fileName).toBeTruthy();
  //       }
  //     }
  //   });

  //   test('TU04: Upload file with validation - check file size', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');
  //         await fileInput.setInputFiles(testFilePath);

  //         // Validate file size using Playwright API
  //         const fileStats = fs.statSync(testFilePath);
  //         expect(fileStats.size).toBeGreaterThan(0);
  //       }
  //     }
  //   });

  //   test('TU05: Upload file with validation - check file type', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');

  //         // Set file
  //         await fileInput.setInputFiles(testFilePath);

  //         // Validate file extension
  //         const fileName = testFilePath.split('\\').pop() || '';
  //         expect(fileName).toMatch(/\.txt$/);
  //       }
  //     }
  //   });

  //   test('TU06: Upload large file', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');
  //         await fileInput.setInputFiles(largeFilePath);

  //         // Verify large file was uploaded
  //         const fileStats = fs.statSync(largeFilePath);
  //         expect(fileStats.size).toBe(1024 * 100); // 100KB
  //       }
  //     }
  //   });

  //   test('TU07: Clear file input', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');

  //         // Upload file
  //         await fileInput.setInputFiles(testFilePath);
  //         let fileName = await fileInput.inputValue();
  //         expect(fileName).toContain('test-document.txt');

  //         // Clear file
  //         await fileInput.setInputFiles([]);
  //         fileName = await fileInput.inputValue();
  //         expect(fileName).toBe('');
  //       }
  //     }
  //   });

  //   test('TU08: Verify file input accepts attribute', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');

  //         // Check if file input has accept attribute
  //         const acceptAttr = await fileInput.getAttribute('accept');
  //         // acceptAttr might be null or contain file types like "image/*" or ".pdf"
  //         expect(typeof acceptAttr).toBe(acceptAttr ? 'string' : 'object');
  //       }
  //     }
  //   });

  //   test('TU09: Verify multiple attribute on file input', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');

  //         // Check if file input supports multiple files
  //         const multipleAttr = await fileInput.getAttribute('multiple');
  //         // multipleAttr is null if not present, or empty string if present
  //         const supportsMultiple = multipleAttr !== null;
  //         expect(typeof supportsMultiple).toBe('boolean');
  //       }
  //     }
  //   });

  //   test('TU10: Upload file and verify file exists', async ({ page }) => {
  //     const uploadDemoUrl =
  //       'https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_type_file';
  //     await page.goto(uploadDemoUrl);

  //     // Verify test file exists before upload
  //     expect(fs.existsSync(testFilePath)).toBe(true);

  //     const frameHandle = await page.$('iframe[title="trypython.com Editor"]');
  //     if (frameHandle) {
  //       const frame = await frameHandle.contentFrame();
  //       if (frame) {
  //         const fileInput = frame.locator('input[type="file"]');
  //         await fileInput.setInputFiles(testFilePath);

  //         // After upload, verify the file still exists locally
  //         expect(fs.existsSync(testFilePath)).toBe(true);

  //         // Get file info
  //         const fileStats = fs.statSync(testFilePath);
  //         expect(fileStats.isFile()).toBe(true);
  //       }
  //     }
  //   });
});
