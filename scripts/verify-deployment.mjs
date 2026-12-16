import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const url = process.argv[2];
if (!url?.startsWith('https://')) throw new Error('Supply the deployed HTTPS URL.');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { name: 'Xin chào Huỳnh Ngọc Nhật Linh!' }).waitFor();
  await page.screenshot({path: 'docs/screenshots/live-dashboard.png', fullPage: true, animations: 'disabled'});
  await page.goto(url + '#/materials');
  const links = await page.locator('.resource .btn').evaluateAll(nodes => nodes.map(n => n.href));
  assert.equal(links.length, 2);
  assert(links.every(link => link.startsWith(url + '#/subjects/')));
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({status:response.status(),greeting:'verified',materialLinks:links,pageErrors:errors}));
} finally { await browser.close(); }
