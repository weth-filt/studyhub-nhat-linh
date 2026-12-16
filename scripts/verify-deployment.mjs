import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const url = process.argv[2];
if (!url?.startsWith('https://')) throw new Error('Supply the deployed HTTPS URL.');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { name: 'Xin chào Huỳnh Ngọc Nhật Linh!' }).waitFor();
  await page.screenshot({
    path: 'docs/screenshots/live-dashboard.png',
    fullPage: true,
    animations: 'disabled',
  });
  await page.goto(url + '#/materials');
  const links = await page
    .locator('.resource .btn')
    .evaluateAll((nodes) => nodes.map((n) => n.href));
  assert.equal(links.length, 3);
  assert(links.every((link) => link.startsWith(url + '#/subjects/')));
  await page.goto(url + '#/subjects/eng104?tab=content');
  await page
    .getByRole('heading', { name: 'Ngữ pháp tiếng Anh · ENG 104 · Basic English Grammar' })
    .waitFor();
  assert.equal(await page.locator('.knowledge').count(), 14);
  await page.locator('.knowledge summary').first().click();
  assert((await page.locator('.grammar-theory').first().innerText()).includes('a piece of advice'));
  await page.goto(url + '#/subjects/eng104/review?unit=1');
  await page.getByRole('button', { name: 'Xem gợi ý', exact: true }).click();
  assert((await page.locator('.hint-content').innerText()).includes('không'));
  await page.locator('.option').first().click();
  assert.equal(await page.locator('.option-explanations li').count(), 4);
  assert.equal(await page.locator('.workspace-handbook .handbook-chapter').count(), 25);
  const book = page.locator('.workspace-handbook');
  assert.equal(
    await book
      .getByRole('button', { name: 'Ôn cấp tốc', exact: true })
      .getAttribute('aria-pressed'),
    'true',
  );
  await book.getByRole('textbox', { name: 'Tìm toàn bộ sổ tay ôn thi' }).fill('cau dieu kien');
  await book
    .locator('.theory-search-result')
    .filter({ hasText: 'Conditional Sentences' })
    .first()
    .click();
  const chapter = book.locator('[id="inline-conditionals"] .chapter-toggle');
  assert.equal(await chapter.getAttribute('aria-expanded'), 'true');
  await page.getByRole('button', { name: 'Câu tiếp theo' }).click();
  assert.equal(await chapter.getAttribute('aria-expanded'), 'true');
  const records = await page.evaluate(
    () => JSON.parse(localStorage.getItem('studyhub.state')).records,
  );
  await book.getByRole('button', { name: 'Bảng công thức', exact: true }).click();
  const formula = book.locator('[id="inline-conditionals"] .formula-entry').first();
  const formulaId = await formula.getAttribute('data-formula-id');
  await formula.getByRole('button', { name: /^Chưa nhớ:/ }).click();
  assert.equal(
    await formula.getByRole('button', { name: /^Đã nhớ:/ }).getAttribute('aria-pressed'),
    'true',
  );
  await book.getByRole('checkbox', { name: 'Chỉ công thức chưa nhớ', exact: true }).check();
  assert.equal(await book.locator(`[data-formula-id="${formulaId}"]`).count(), 0);
  await page.reload();
  await book.getByRole('button', { name: 'Bảng công thức', exact: true }).waitFor();
  assert.equal(
    await book
      .getByRole('button', { name: 'Bảng công thức', exact: true })
      .getAttribute('aria-pressed'),
    'true',
  );
  assert.equal(
    await book
      .locator(`[data-formula-id="${formulaId}"]`)
      .getByRole('button', { name: /^Đã nhớ:/ })
      .getAttribute('aria-pressed'),
    'true',
  );
  assert.deepEqual(
    await page.evaluate(() => JSON.parse(localStorage.getItem('studyhub.state')).records),
    records,
  );
  await page.goto(url + '#/exams?subject=eng104');
  assert.equal(
    await page.getByRole('combobox', { name: 'Môn học', exact: true }).inputValue(),
    'eng104',
  );
  await page.getByRole('button', { name: 'Bắt đầu kiểm tra', exact: true }).click();
  await page.locator('.option').first().click();
  assert.equal(
    await page.locator('.question-hint, .answer-feedback, .option-explanations, .handbook').count(),
    0,
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      status: response.status(),
      greeting: 'verified',
      materialLinks: links,
      pageErrors: errors,
      eng104: 'theory, hints, explanations and exam isolation verified',
      handbook:
        '25 chapters; cram default, formula recall/filter/reload, independent lookup and retained chapter verified',
    }),
  );
} finally {
  await browser.close();
}
