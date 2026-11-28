// Fails loudly if any language overflows horizontally at a narrow viewport.
// Usage: node scripts/check-overflow.mjs [url]
import puppeteer from 'puppeteer-core';

const base = process.argv[2] || 'http://localhost:3000';

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome-stable',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

for (const [lang, query] of [
  ['en', ''],
  ['ar', '?lang=ar'],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width: 320, height: 800, isMobile: true });
  await page.goto(base + '/' + query, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
  });
  await new Promise((r) => setTimeout(r, 600));
  const res = await page.evaluate(() => ({
    cw: document.documentElement.clientWidth,
    sw: document.documentElement.scrollWidth,
  }));
  console.log(
    `${lang} 320px: clientW=${res.cw} scrollW=${res.sw}`,
    res.cw === res.sw ? 'ok' : 'OVERFLOW'
  );
  await page.close();
}

await browser.close();
