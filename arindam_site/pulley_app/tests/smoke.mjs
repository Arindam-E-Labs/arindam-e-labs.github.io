import { chromium } from 'playwright';
import fs from 'node:fs';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));

try {
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.getByText('ARINDAM E-LABS', { exact: false }).first().waitFor();
  const canvas = page.locator('canvas').first();
  await canvas.waitFor();
  const size = await canvas.evaluate(el => ({ width: el.width, height: el.height }));
  if (size.width < 300 || size.height < 200) throw new Error('Canvas has invalid dimensions: ' + JSON.stringify(size));

  await page.getByRole('button', { name: /Three-mass track/i }).click();
  await page.getByText('Raised track tilt').waitFor();

  if (await page.getByRole('button', { name: /Multi-pulley tackle/i }).count() !== 0) {
    throw new Error('Removed multi-gear pulley mode is still visible');
  }

  await page.getByRole('button', { name: /Two-mass incline/i }).last().click();
  const before = await canvas.evaluate(el => el.toDataURL());
  await page.getByText('RUN SIMULATION', { exact: true }).click();
  await page.waitForTimeout(700);
  await page.getByText('PAUSE SIMULATION', { exact: true }).waitFor();
  const after = await canvas.evaluate(el => el.toDataURL());
  if (before === after) throw new Error('Canvas did not visually update during the run');

  if (errors.length) throw new Error('Browser runtime errors: ' + errors.join(' | '));
  fs.mkdirSync('artifacts', { recursive: true });
  await page.screenshot({ path: 'artifacts/pulley-smoke.png', fullPage: true });
  console.log('PASS: canvas rendered; only the two requested simulator modes remain; three-mass tilt control appeared; two-mass simulation animated; no page errors.');
} finally {
  await browser.close();
}
