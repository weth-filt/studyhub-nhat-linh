import { test, expect } from '@playwright/test';

const path = '/#/subjects/eng104/review?unit=1';
const searchLabel = 'Tìm toàn bộ sổ tay ôn thi';

test('three columns, independent theory, reading preferences and collapse restoration', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(path);
  const left = page.locator('.workspace-handbook');
  const center = page.locator('.workspace-question-center');
  const right = page.locator('.workspace-navigator');
  const boxes = await Promise.all([left.boundingBox(), center.boundingBox(), right.boundingBox()]);
  expect(boxes[0]!.x + boxes[0]!.width).toBeLessThan(boxes[1]!.x);
  expect(boxes[1]!.x + boxes[1]!.width).toBeLessThan(boxes[2]!.x);
  await left.getByRole('textbox', { name: searchLabel }).fill('cau dieu kien');
  await left
    .locator('.theory-search-result')
    .filter({ hasText: 'Conditional Sentences' })
    .first()
    .click();
  const chapter = left.locator('[id="inline-conditionals"]');
  await expect(chapter.locator('.chapter-toggle')).toHaveAttribute('aria-expanded', 'true');
  await chapter.getByRole('button', { name: 'Xem lý thuyết đầy đủ', exact: true }).click();
  const section = chapter
    .locator('.handbook-section')
    .filter({ has: page.locator('.theory-section-content') })
    .first();
  await section.getByRole('button', { name: 'Lưu kiến thức', exact: true }).click();
  await section.getByRole('button', { name: 'Đánh dấu đã học', exact: true }).click();
  const formula = await section.locator('.theory-formulas code').first().textContent();
  await section
    .getByRole('button', { name: /^Sao chép công thức/ })
    .first()
    .click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(formula);
  await left.getByRole('button', { name: 'Bảng công thức', exact: true }).click();
  await expect(chapter.locator('.theory-examples')).toHaveCount(0);
  await expect(chapter.locator('.theory-formulas')).toBeVisible();
  await left.getByRole('button', { name: 'Lý thuyết đầy đủ', exact: true }).click();
  await expect(section.locator('.theory-examples')).toHaveCount(1);
  const initialQuestion = await page.locator('.question-text').textContent();
  await chapter.locator('.chapter-summary summary').click();
  const table = chapter.locator('.chapter-summary .theory-table-wrap');
  await table.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.question-text')).toHaveText(initialQuestion!);
  await left.locator('.handbook-scroll').evaluate((el) => {
    el.scrollTop += 150;
  });
  const top = await left.locator('.handbook-scroll').evaluate((el) => el.scrollTop);
  await page.getByRole('button', { name: 'Xem gợi ý', exact: true }).click();
  await page.locator('.option').first().click();
  await page.getByRole('button', { name: 'Câu tiếp theo' }).click();
  await expect(chapter.locator('.chapter-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect(
    section.getByRole('button', { name: 'Đã lưu kiến thức', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  expect(await left.locator('.handbook-scroll').evaluate((el) => el.scrollTop)).toBeCloseTo(top, 0);
  await left.getByRole('button', { name: 'Thu gọn sổ tay ôn thi cấp tốc' }).click();
  await expect(left.locator('.handbook')).toBeHidden();
  await left.getByRole('button', { name: 'Mở sổ tay ôn thi cấp tốc' }).click();
  expect(await left.locator('.handbook-scroll').evaluate((el) => el.scrollTop)).toBeCloseTo(top, 0);
  await right.getByRole('button', { name: 'Thu gọn danh sách câu hỏi' }).click();
  await expect(right.locator('.question-nav')).toBeHidden();
  await right.getByRole('button', { name: 'Mở danh sách câu hỏi' }).click();
  await expect(right.locator('.question-nav')).toBeVisible();
  await page.reload();
  await expect(chapter.locator('.chapter-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect(section.getByRole('button', { name: 'Đã học', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('mobile drawers and full screen reading preserve question, hint, answer, focus and scroll', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(path);
  await page.getByRole('button', { name: 'Xem gợi ý', exact: true }).click();
  await page.locator('.option').first().click();
  const question = await page.locator('.question-text').textContent();
  const chosen = await page.locator('.option.chosen').textContent();
  const trigger = page.getByRole('button', { name: 'Sổ tay ôn thi cấp tốc', exact: true });
  await trigger.scrollIntoViewIfNeeded();
  const top = await page.evaluate(() => scrollY);
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveCount(1);
  expect(await page.locator('body').evaluate((el) => el.style.overflow)).toBe('hidden');
  await dialog.getByRole('textbox', { name: searchLabel }).fill('in the east');
  await dialog.locator('.theory-search-result').first().click();
  await dialog
    .getByRole('button', { name: 'Mở rộng chương Các thì và cách nhìn thời gian' })
    .click();
  await expect(dialog).toHaveClass(/reading-panel/);
  expect((await dialog.boundingBox())!.width).toBe(390);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveClass(/left-drawer/);
  await page.keyboard.press('Tab');
  expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(top, 0);
  await expect(trigger).toBeFocused();
  await expect(page.locator('.question-text')).toHaveText(question!);
  await expect(page.locator('.option.chosen')).toHaveText(chosen!);
  await expect(page.locator('.hint-content')).toBeVisible();
  await expect(page.locator('.answer-feedback')).toContainText('Chính xác');
  await page.getByRole('button', { name: 'Danh sách câu hỏi', exact: true }).click();
  await expect(dialog).toHaveCount(1);
  await expect(dialog).toHaveClass(/right-drawer/);
  await expect(dialog.locator('.handbook')).toHaveCount(0);
  await page.mouse.click(1, 400); // exposed backdrop to the left of the right drawer
  await expect(dialog).toHaveCount(0);
  await trigger.click();
  await expect(dialog.locator('[id="inline-tenses"] .chapter-toggle')).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Danh sách câu hỏi', exact: true }).click();
  await dialog.getByRole('button', { name: 'Câu 2', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.learning-counter')).toContainText('Câu 2 / 6');
});

test('wide reader searches other chapters, filters and handles empty results', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(path);
  await page.getByRole('button', { name: 'Mở rộng chương Danh từ', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', { name: searchLabel }).fill('present simple');
  await dialog
    .locator('.theory-search-result')
    .filter({ has: page.getByText('Hiện tại đơn', { exact: true }) })
    .first()
    .click();
  await expect(
    dialog.locator('[id="wide-tenses/present-simple"] .theory-section-content'),
  ).toBeVisible();
  await expect(dialog.locator('.workspace-modal-heading')).toContainText('Các thì');
  await dialog.locator('.handbook-chapter-filter summary').click();
  await dialog.getByRole('combobox', { name: 'Lọc chương ngữ pháp' }).selectOption('modals');
  await expect(dialog.locator('.workspace-modal-heading')).toContainText('Động từ khuyết thiếu');
  await dialog.getByRole('textbox', { name: searchLabel }).fill('xyz-no-such-knowledge');
  await expect(dialog.getByText('Không tìm thấy nội dung.', { exact: false })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.question-text')).toHaveText('She gave me some ___.');
});

test('failed handbook load offers recovery and keeps the quiz usable', async ({ page }) => {
  await page.route('**/features/handbook/Workspace.tsx*', (route) => route.abort());
  await page.goto(path);
  await expect(page.getByRole('alert')).toContainText('Không tải được sổ tay');
  await expect(page.getByRole('button', { name: 'Tải lại sổ tay', exact: true })).toBeVisible();
  await page.locator('.option').first().click();
  await expect(page.locator('.answer-feedback')).toContainText('Chính xác');
});

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920])
  for (const theme of ['light', 'dark'])
    test(`handbook responsive ${width} ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(
        (t) => localStorage.setItem('studyhub.theme', JSON.stringify(t)),
        theme,
      );
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(path);
      if (width < 1280)
        await page.getByRole('button', { name: 'Sổ tay ôn thi cấp tốc', exact: true }).click();
      const book = width < 1280 ? page.getByRole('dialog') : page.locator('.workspace-handbook');
      await expect(book.getByRole('button', { name: 'Ôn cấp tốc', exact: true })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      await book.locator('.chapter-toggle').first().click();
      await expect(book.locator('.quick-review-content.cram')).toBeVisible();
      await page.screenshot({
        path: `test-results/quick-review-${width}-${theme}.png`,
        animations: 'disabled',
      });
      await book.getByRole('button', { name: 'Bảng công thức', exact: true }).click();
      await expect(book.locator('.quick-review-content.formulas')).toBeVisible();
      await expect(book.locator('.quick-review-content.formulas .quick-traps')).toHaveCount(0);
      await book.getByRole('textbox', { name: searchLabel }).fill('present simple');
      await book
        .locator('.theory-search-result')
        .filter({ has: page.getByText('Hiện tại đơn', { exact: true }) })
        .first()
        .click();
      await expect(book.locator('.theory-section-content').first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      expect(await book.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `test-results/handbook-${width}-${theme}.png`,
        animations: 'disabled',
      });
      expect(errors).toEqual([]);
    });

test('cram defaults, grouped chapters and practical guides retain the independent quiz', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(path);
  const book = page.locator('.workspace-handbook');
  await expect(book.locator('.handbook-title')).toContainText('ENG 104 · Grammar Quick Review');
  await expect(book.locator('.handbook-chapter')).toHaveCount(25);
  await expect(book.locator('.quick-review-group')).toHaveCount(3);
  await expect(book.locator('.chapter-toggle').first()).toContainText('To V, V-ing');
  await expect(book.getByRole('combobox', { name: 'Lọc chương ngữ pháp' })).toBeHidden();
  await book.locator('[id="inline-guide-recognition"] summary').click();
  await expect(book.locator('[id="inline-guide-recognition"] ol li')).toHaveCount(6);
  await expect(book.locator('[id="inline-guide-recognition"] tbody tr')).toHaveCount(14);
  await book.locator('[id="inline-guide-traps"] summary').click();
  await expect(book.locator('[id="inline-guide-traps"] tbody tr')).toHaveCount(18);
  await book.getByRole('textbox', { name: searchLabel }).fill('decide');
  await book
    .locator('.theory-search-result')
    .filter({ hasText: 'Ôn cấp tốc · Gerunds' })
    .first()
    .click();
  await expect(book.locator('[id="inline-verb-patterns"]')).toContainText(
    'Try restarting the app.',
  );
  await expect(page.locator('.question-text')).toHaveText('She gave me some ___.');
  await book.getByRole('textbox', { name: searchLabel }).fill('advice');
  await book.locator('.theory-search-result').filter({ hasText: 'Ôn cấp tốc · Nouns' }).click();
  const chapter = book.locator('[id="inline-nouns"]');
  await expect(chapter).toContainText('paper');
  await page.getByRole('button', { name: 'Câu tiếp theo' }).click();
  await expect(chapter.locator('.chapter-toggle')).toHaveAttribute('aria-expanded', 'true');
});

test('recall is per canonical formula, survives reload and filters without changing learning progress', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(path);
  await page.locator('.option').first().click();
  const before = await page.evaluate(
    () => JSON.parse(localStorage.getItem('studyhub.state')!).records,
  );
  const book = page.locator('.workspace-handbook');
  await book.locator('[id="inline-nouns"] .chapter-toggle').click();
  const formula = book.locator('[data-formula-id="nouns/countability/formula-0"]');
  const text = await formula.locator('code').textContent();
  await formula.getByRole('button', { name: /^Chưa nhớ:/ }).click();
  await expect(formula.getByRole('button', { name: /^Đã nhớ:/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await book.getByRole('checkbox', { name: 'Chỉ công thức chưa nhớ', exact: true }).check();
  await expect(formula).toHaveCount(0);
  await book.getByRole('button', { name: 'Bảng công thức', exact: true }).click();
  await expect(formula).toHaveCount(0);
  await book.getByRole('checkbox', { name: 'Chỉ công thức chưa nhớ', exact: true }).uncheck();
  await expect(formula.locator('code')).toHaveText(text!);
  await expect(formula.getByRole('button', { name: /^Đã nhớ:/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.reload();
  await expect(book.getByRole('button', { name: 'Bảng công thức', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(formula.getByRole('button', { name: /^Đã nhớ:/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await formula.getByRole('button', { name: /^Đã nhớ:/ }).click();
  await expect(formula.getByRole('button', { name: /^Chưa nhớ:/ })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem('studyhub.state')!).records),
  ).toEqual(before);
});

test('mobile tools stay compact and full theory is retained after upgrading a legacy backup', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(path);
  await page.locator('.option').first().click();
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('studyhub.state') || '{}');
    if (s.handbook) {
      delete s.handbook.quickReviewVersion;
      s.handbook.mode = 'quick';
    }
    localStorage.setItem('studyhub.state', JSON.stringify(s));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Sổ tay ôn thi cấp tốc', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Ôn cấp tốc', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  const height = await dialog
    .locator('.handbook-fixed')
    .evaluate((el) => el.getBoundingClientRect().bottom);
  expect(height).toBeLessThan(200);
  await dialog.getByRole('button', { name: 'Lý thuyết đầy đủ', exact: true }).click();
  await expect(dialog.locator('.handbook-chapter')).toHaveCount(25);
  await dialog.getByRole('textbox', { name: searchLabel }).fill('present simple');
  await dialog
    .locator('.theory-search-result')
    .filter({ has: page.getByText('Hiện tại đơn', { exact: true }) })
    .first()
    .click();
  await expect(dialog.locator('.theory-section-content')).toContainText('Khái niệm');
  await expect(dialog.locator('.theory-section-content .theory-examples')).toHaveCount(1);
});
