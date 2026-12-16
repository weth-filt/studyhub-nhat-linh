import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
test('mobile exam focus, stable shuffled answers, result and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/exams?subject=english');
  await page.getByLabel('Xáo trộn đáp án', { exact: true }).check();
  await page.getByRole('button', { name: 'Bắt đầu kiểm tra', exact: true }).click();
  const text = await page.locator('.option').first().textContent();
  await page.locator('.option').first().click();
  await page.reload();
  await expect(page.locator('.option.chosen')).toHaveText(text!);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.screenshot({
    path: 'test-results/exam-focus-360.png',
    fullPage: true,
    animations: 'disabled',
  });
  await page.getByRole('button', { name: 'Nộp bài', exact: true }).click();
  await page.getByRole('button', { name: 'Xác nhận nộp bài' }).click();
  await expect(page.getByRole('button', { name: 'Làm lại cùng đề' })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.screenshot({
    path: 'test-results/exam-result-360.png',
    fullPage: true,
    animations: 'disabled',
  });
  await page.goto('/#/subjects/hsk1/flashcards');
  expect(
    await page.locator('.flash-inner').evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe('0s');
  await page.getByRole('link', { name: 'Đến nội dung' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  expect(page.url()).toContain('/subjects/hsk1/flashcards');
});
test('backup downloads current notes and invalid import preserves existing data', async ({
  page,
}) => {
  await page.goto('/#/tools');
  await page.getByLabel('Ghi chú học tập').fill('Ghi nhớ kiến thức hôm nay');
  await page.goto('/#/settings');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Xuất dữ liệu' }).click();
  const download = await downloadPromise;
  const data = JSON.parse(await readFile((await download.path())!, 'utf8'));
  expect(data.notes).toBe('Ghi nhớ kiến thức hôm nay');
  await page
    .locator('input[type=file]')
    .setInputFiles({
      name: 'invalid.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"version":100}'),
    });
  await expect(page.getByRole('status')).toContainText('File không đúng định dạng');
  await page.goto('/#/tools');
  await expect(page.getByLabel('Ghi chú học tập')).toHaveValue('Ghi nhớ kiến thức hôm nay');
});
