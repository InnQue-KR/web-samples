// README 화면 캡처를 다시 만든다. 먼저 npm run build. 사용: node scripts/readme-shots.mjs
// 결과: docs/assets/readme/<sample-id>-<이름>.png (PC 1280×800, 모바일 390×844 @2x)
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './serve-dist.mjs';

const OUT = fileURLToPath(new URL('../docs/assets/readme/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const server = await startServer(0);
const ORIGIN = `http://127.0.0.1:${server.address().port}`;
const PC = { viewport: { width: 1280, height: 800 } };
const MOBILE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

// [파일 이름, 주소, 기기, 캡처할 구역(없으면 첫 화면)]
const SHOTS = [
  ['landing-01-pc', '/landing-01/', PC],
  ['landing-01-mobile', '/landing-01/', MOBILE],
  ['landing-01-classes-pc', '/landing-01/', PC, '#classes-title'],
  ['landing-01-apply-pc', '/landing-01/', PC, '#apply-title'],
  ['company-01-pc', '/company-01/', PC],
  ['company-01-mobile', '/company-01/', MOBILE],
  ['company-01-cases-pc', '/company-01/cases/', PC, '.case-grid'],
  ['company-01-quote-pc', '/company-01/quote/', PC, 'form'],
];

const browser = await chromium.launch();
try {
  for (const [name, path, device, section] of SHOTS) {
    const context = await browser.newContext({ ...device, reducedMotion: 'reduce', locale: 'ko-KR' });
    const page = await context.newPage();
    await page.goto(ORIGIN + path, { waitUntil: 'networkidle' });
    if (section) {
      await page.evaluate((s) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + window.scrollY - 140), section); // 고정 머리말 아래로
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}${name}.png` });
    console.log(`${name}.png`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
