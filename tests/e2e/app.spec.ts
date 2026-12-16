import { test, expect } from '@playwright/test';
const routes = [
  ['/subjects', 'Thư viện môn học'],
  ['/subjects/hsk1', 'Tiếng Trung · HSK 1 · Hán ngữ sơ cấp'],
  ['/subjects/english/review?unit=1', 'Cùng ôn tập tiếng anh'],
  ['/exams', 'Thử sức, hiểu mình hơn'],
  ['/subjects/hsk1/flashcards', 'Một từ mới, một kết nối mới'],
  ['/games', 'Học bằng một cách khác'],
  ['/materials', 'Thư viện tài liệu'],
  ['/analytics', 'Từng bước tiến bộ'],
  ['/tools', 'Thêm tập trung, bớt xao nhãng'],
  ['/planner', 'Dành chỗ cho việc học'],
  ['/settings', 'Không gian theo cách của bạn'],
];
for (const width of [360, 1440])
  for (const theme of ['light', 'dark']) {
    test(`all learning pages ${width}px ${theme}`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width, height: 1000 });
      await page.addInitScript(
        (t) => localStorage.setItem('studyhub.theme', JSON.stringify(t)),
        theme,
      );
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      for (const [path, title] of routes) {
        await page.goto('/#' + path);
        await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          path,
        ).toBeTruthy();
        await page.screenshot({
          path: `test-results/page-${path
            .split('/')
            .filter(Boolean)
            .join('-')
            .replace(/[^a-z0-9-]/gi, '_')}-${width}-${theme}.png`,
          fullPage: true,
          animations: 'disabled',
        });
      }
      expect(errors).toEqual([]);
    });
  }
test('loads original knowledge and finishes matching game', async ({ page }) => {
  await page.goto('/#/subjects/hsk1?tab=content');
  await page.locator('.knowledge summary').first().click();
  await expect(page.locator('.knowledge').first()).toContainText('Kính ngữ');
  await page.goto('/#/games');
  await page.getByRole('button', { name: 'Bắt đầu ghép cặp' }).click();
  const { default: source } = await import('../../src/data/catalog.json', {
    with: { type: 'json' },
  });
  const left = await page
    .locator('.matching-grid>div')
    .first()
    .getByRole('button')
    .allTextContents();
  for (const front of left) {
    const back = source.vocab.find((v) => v.front === front)?.back;
    expect(back).toBeTruthy();
    await page
      .locator('.matching-grid>div')
      .first()
      .getByRole('button', { name: front, exact: true })
      .click();
    await page
      .locator('.matching-grid>div')
      .last()
      .getByRole('button', { name: back!, exact: true })
      .click();
  }
  await expect(
    page.getByRole('heading', { name: 'Hoàn thành! Bạn đã ghép đúng 6 cặp.' }),
  ).toBeVisible();
});
test('expired restored exam submits automatically once', async ({ page }) => {
  await page.goto('/#/exams');
  await page.getByRole('button', { name: 'Bắt đầu kiểm tra', exact: true }).click();
  await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('studyhub.state')!);
    data.active.deadline = Date.now() - 1;
    localStorage.setItem('studyhub.state', JSON.stringify(data));
  });
  await page.reload();
  await expect(page.getByRole('button', { name: 'Xem đáp án & lời giải' })).toBeVisible();
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem('studyhub.state')!).results.length),
  ).toBe(1);
});
test('dashboard greeting, navigation, theme and command palette', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Xin chào Huỳnh Ngọc Nhật Linh!' })).toBeVisible();
  await page.getByRole('button', { name: 'Bật chế độ tối' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.keyboard.press('Control+k');
  await page.getByRole('textbox', { name: 'Tìm môn, bài học, câu hỏi, từ vựng' }).fill('Lịch học');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Dành chỗ cho việc học' })).toBeVisible();
});
test('review answer, bookmark, mistake and reload persistence', async ({ page }) => {
  await page.goto('/#/subjects/english/review?unit=1');
  await page.getByRole('button', { name: 'Đánh dấu câu hỏi', exact: true }).click();
  await page.locator('.option').nth(1).click();
  await page.getByRole('button', { name: 'Kiểm tra đáp án', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toContainText('Đáp án đúng');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Bỏ đánh dấu' })).toBeVisible();
  await page.goto('/#/subjects/english/mistakes');
  await expect(page.locator('.question-text')).toContainText('My sister');
});
test('exam survives reload and submitting creates one history record', async ({ page }) => {
  await page.goto('/#/exams?subject=english');
  await page.getByRole('button', { name: 'Bắt đầu kiểm tra', exact: true }).click();
  await page.locator('.option').first().click();
  await page.reload();
  await expect(page.locator('.option.chosen')).toHaveCount(1);
  await page.getByRole('button', { name: 'Nộp bài', exact: true }).click();
  await page.getByRole('button', { name: 'Xác nhận nộp bài' }).click();
  await expect(page.getByRole('button', { name: 'Xem đáp án & lời giải' })).toBeVisible();
  await page.reload();
  const count = await page.evaluate(
    () => JSON.parse(localStorage.getItem('studyhub.state')!).results.length,
  );
  expect(count).toBe(1);
});
test('planner and flashcards work', async ({ page }) => {
  await page.goto('/#/planner');
  await page.getByLabel('Nội dung học').fill('Ôn từ vựng bài 1');
  await page.getByRole('button', { name: 'Thêm kế hoạch' }).click();
  await page.getByRole('button', { name: 'Đánh dấu hoàn thành' }).click();
  await expect(page.locator('.plan.done')).toHaveCount(1);
  await page.goto('/#/subjects/hsk1/flashcards');
  await page.getByRole('button', { name: 'Lật thẻ từ vựng' }).click();
  await expect(page.locator('.flashcard')).toHaveClass(/flipped/);
  await page.getByRole('button', { name: 'Đã thuộc', exact: true }).click();
  await expect(page.getByText('1/344 đã thuộc')).toBeVisible();
});
for (const width of [360, 390, 768, 1440, 1920])
  for (const theme of ['light', 'dark'])
    test(`dashboard ${width}px ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.addInitScript(
        (theme) => localStorage.setItem('studyhub.theme', JSON.stringify(theme)),
        theme,
      );
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('/');
      await expect(
        page.getByRole('heading', { name: 'Xin chào Huỳnh Ngọc Nhật Linh!' }),
      ).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBeTruthy();
      await page.screenshot({
        path: `test-results/dashboard-${width}-${theme}.png`,
        fullPage: true,
        animations: 'disabled',
      });
      expect(errors).toEqual([]);
    });
