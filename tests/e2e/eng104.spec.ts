import { test, expect } from '@playwright/test';

test('ENG 104 discovery, theory, search and scoped exam setup', async ({ page }) => {
  await page.goto('/#/subjects');
  const card = page.locator('.subject-card').filter({ hasText: 'ENG 104' });
  await expect(card).toContainText('14 chuyên đề');
  await expect(card).toContainText('72 câu hỏi');
  await card.getByRole('link', { name: 'Khám phá môn học' }).click();
  await expect(
    page.getByRole('heading', { name: 'Ngữ pháp tiếng Anh · ENG 104 · Basic English Grammar' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Lý thuyết & cấu trúc', exact: true }).click();
  await expect(page.locator('.knowledge')).toHaveCount(14);
  await page.locator('.knowledge summary').first().click();
  await expect(page.locator('.grammar-theory').first()).toContainText(
    'a piece of advice; two children',
  );
  await page
    .locator('.grammar-theory')
    .first()
    .getByRole('link', { name: 'Kiểm tra chuyên đề' })
    .click();
  await expect(page.getByRole('combobox', { name: 'Môn học', exact: true })).toHaveValue('eng104');
  await expect(page.getByRole('combobox', { name: 'Phạm vi', exact: true })).toHaveValue('1');
  await expect(page.getByRole('spinbutton', { name: 'Số câu hỏi', exact: true })).toHaveValue('6');
  await page.keyboard.press('Control+k');
  await page.getByRole('textbox', { name: 'Tìm môn, bài học, câu hỏi, từ vựng' }).fill('ENG 104');
  await expect(page.locator('.search-item')).toHaveCount(1);
});
test('review hints, immediate feedback, all option explanations and mistake persistence', async ({
  page,
}) => {
  await page.goto('/#/subjects/eng104/review?unit=1');
  await expect(page.locator('.answer-feedback')).toHaveCount(0);
  await expect(page.locator('.option-explanations')).toHaveCount(0);
  await expect(page.locator('.hint-content')).toHaveCount(0);
  await page.getByRole('button', { name: 'Xem gợi ý', exact: true }).click();
  await expect(page.locator('.hint-content')).toHaveText('Xác định danh từ đếm được hay không.');
  await page.locator('.option').filter({ hasText: 'advices' }).click();
  await expect(page.locator('.answer-feedback')).toContainText('Đáp án đúng');
  await expect(page.locator('.option-explanations li')).toHaveCount(4);
  await expect(page.locator('.option-explanations')).toContainText('Advise là động từ');
  await expect(page.locator('.option.correct')).toContainText('advice');
  await expect(page.locator('.question-nav button.active.answered')).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );
  await page.getByRole('button', { name: 'Câu tiếp theo' }).click();
  await expect(page.locator('.hint-content')).toHaveCount(0);
  await expect(page.locator('.answer-feedback')).toHaveCount(0);
  await page.reload();
  await page.goto('/#/subjects/eng104/mistakes');
  await expect(page.locator('.question-text')).toHaveText('She gave me some ___.');
  await expect(page.getByText('Đã sai 1 lần · Đúng 0 lần')).toBeVisible();
  await page
    .locator('.option')
    .filter({ hasText: /^Aadvice$/ })
    .click();
  await expect(page.locator('.answer-feedback')).toContainText('Chính xác');
  await expect(page.getByText('Đã sai 1 lần · Đúng 1 lần')).toBeVisible();
});
test('ENG 104 exam hides hints and answers until submission, restores and reviews', async ({
  page,
}) => {
  await page.goto('/#/exams?subject=eng104&unit=1');
  await page.getByLabel('Số câu hỏi', { exact: true }).fill('2');
  await page.getByLabel('Xáo trộn đáp án', { exact: true }).check();
  await page.getByRole('button', { name: 'Bắt đầu kiểm tra', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Xem gợi ý', exact: true })).toHaveCount(0);
  await page.locator('.option').first().click();
  await expect(page.locator('.answer-feedback')).toHaveCount(0);
  await expect(page.locator('.option-explanations')).toHaveCount(0);
  await expect(page.locator('.grammar-recap')).toHaveCount(0);
  const chosen = await page.locator('.option.chosen').textContent();
  await page.reload();
  await expect(page.locator('.option.chosen')).toHaveText(chosen!);
  await page.getByRole('button', { name: 'Nộp bài', exact: true }).click();
  await page.getByRole('button', { name: 'Xác nhận nộp bài' }).click();
  await page.getByRole('button', { name: 'Xem đáp án & lời giải' }).click();
  await expect(page.locator('.option-explanations')).toHaveCount(2);
  await expect(page.locator('.option-explanations li')).toHaveCount(8);
});

for (const width of [360, 390, 768, 1440])
  for (const theme of ['light', 'dark'])
    test(`ENG 104 layouts ${width} ${theme}`, async ({ page }) => {
      test.setTimeout(60000);
      await page.setViewportSize({ width, height: 1000 });
      await page.addInitScript(
        (t) => localStorage.setItem('studyhub.theme', JSON.stringify(t)),
        theme,
      );
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      for (const path of [
        '/#/subjects',
        '/#/subjects/eng104?tab=content',
        '/#/subjects/eng104/review?unit=1',
        '/#/exams?subject=eng104',
      ]) {
        await page.goto(path);
        if (path.includes('tab=content')) await page.locator('.knowledge summary').first().click();
        if (path.includes('/review')) {
          await page.getByRole('button', { name: 'Xem gợi ý', exact: true }).click();
          await page.locator('.option').first().click();
        }
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          path,
        ).toBe(true);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `test-results/eng104-${width}-${theme}-${path.includes('review') ? 'review' : path.includes('content') ? 'theory' : path.includes('exams') ? 'exam' : 'library'}.png`,
          fullPage: true,
          animations: 'disabled',
        });
      }
      expect(errors).toEqual([]);
    });
