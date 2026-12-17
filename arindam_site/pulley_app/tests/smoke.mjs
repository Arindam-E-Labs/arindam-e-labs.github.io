import { chromium } from 'playwright';
import fs from 'node:fs';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));

try {
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.getByText('ARINDAM E-LABS', { exact: false }).first().waitFor();
  await page.getByText('THREE-MASS TILTING TRACK LAB').waitFor();
  await page.getByText('Tilting-track system', { exact: true }).waitFor();
  await page.getByText('Active simulation', { exact: true }).waitFor();
  // The published app must expose exactly one active model, not legacy model selectors.
  if (await page.getByText(/Two-mass incline|Double Atwood|Standard Atwood/i).count() !== 0) {
    throw new Error('A legacy simulation model is still visible');
  }
  const tiltSlider = page.getByText('Raised track tilt (θ)').locator('xpath=../..').locator('input[type="range"]');
  await tiltSlider.waitFor();
  if (await tiltSlider.inputValue() !== '0') throw new Error('Track tilt must start at 0 degrees');
  if (await page.getByRole('button', { name: /^RUN$/i }).count() !== 1) throw new Error('Expected one RUN control in the top toolbar');
  if (await page.getByRole('button', { name: /RUN SIMULATION/i }).count() !== 0) throw new Error('Duplicate sidebar RUN control is still visible');

  if (await page.getByRole('button', { name: /Two-mass incline/i }).count() !== 0) {
    throw new Error('Removed first simulation is still visible');
  }

  const canvas = page.locator('canvas').first();
  await canvas.waitFor();
  const size = await canvas.evaluate(el => ({ width: el.width, height: el.height }));
  if (size.width < 300 || size.height < 100) throw new Error('Canvas has invalid dimensions: ' + JSON.stringify(size));

  await page.getByRole('button', { name: /^RUN$/i }).click();
  await page.getByRole('button', { name: /PAUSE/i }).waitFor();

  if (errors.length) throw new Error('Browser runtime errors: ' + errors.join(' | '));
  fs.mkdirSync('artifacts', { recursive: true });
  await page.screenshot({ path: 'artifacts/pulley-smoke.png', fullPage: true });
  console.log('PASS: single three-mass simulation rendered; run/pause control works; removed incline mode is absent; no page errors.');
} finally {
  await browser.close();
}
