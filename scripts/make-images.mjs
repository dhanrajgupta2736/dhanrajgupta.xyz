// Renders public/og.png from the live hero (light theme), plus the favicon PNGs, using the installed Chrome.
//
//   1. npm run dev            (in another terminal; or point SITE_URL at any running copy)
//   2. npm run og
//
// Needs the `puppeteer-core` dev dependency and a local Chrome or Edge.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const here = dirname(fileURLToPath(import.meta.url));
const pub = join(here, '..', 'public');
const siteUrl = process.env.SITE_URL ?? 'http://localhost:4321';

const chromePaths = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const executablePath = chromePaths.find((p) => existsSync(p));
if (!executablePath) throw new Error('Chrome not found. Set CHROME_PATH.');

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--hide-scrollbars'] });
const page = await browser.newPage();

// 1. Social preview, 1200x630: the real hero with the long copy, buttons and nav links hidden.
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto(siteUrl, { waitUntil: 'networkidle0', timeout: 120000 });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({
  content: `
    .nav-links, .nav-actions, .rotator-line, .hero .lede, .hero .ctas, .tapes, astro-dev-toolbar { display: none !important; }
    .hero-visual { transform: translateY(-24px) scale(0.9) !important; }
    .hero { min-height: 630px !important; padding-top: 0 !important; }
    .hero-inner { min-height: 630px !important; padding-block: 96px 40px !important; align-items: center !important; }
    .hero .title { font-size: 74px !important; }
    .og-domain { margin-left: auto; padding: 8px 16px; border: 1px solid rgb(124 92 255 / 0.35); border-radius: 999px;
      background: rgb(255 255 255 / 0.7); color: #3b2a8f; font: 600 17px/1 'Geist Mono Variable', monospace; }
  `,
});
await page.evaluate(() => {
  const d = document.createElement('span');
  d.className = 'og-domain';
  d.textContent = 'dhanrajgupta.xyz';
  document.querySelector('.nav-inner')?.append(d);
});
await new Promise((r) => setTimeout(r, 2500)); // let the intro animations finish
await page.screenshot({ path: join(pub, 'og.png') });

// 2. Icons: full-bleed square for Apple, rounded mark on transparent for the rest.
const mark = (rx) => `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
    <defs><linearGradient id="g" x1="10" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#7cf7c8"/><stop offset="1" stop-color="#7cb2ff"/></linearGradient></defs>
    <rect width="64" height="64" rx="${rx}" fill="#0d1014"/>
    <path d="M32 11.5 49.75 21.75v20.5L32 52.5 14.25 42.25v-20.5z" fill="none" stroke="url(#g)" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="m24.5 32.5 5.5 5.5 10-11.5" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const renderIcon = async (size, rx) => {
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${mark(rx)}</body></html>`);
  return Buffer.from(await page.screenshot({ omitBackground: true }));
};

// An .ico file can hold PNG images directly (supported since Windows Vista).
const toIco = (images) => {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, at);
    header.writeUInt8(size >= 256 ? 0 : size, at + 1);
    header.writeUInt8(0, at + 2);
    header.writeUInt8(0, at + 3);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(png.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((img) => img.png)]);
};

writeFileSync(join(pub, 'apple-touch-icon.png'), await renderIcon(180, 0));
const icoImages = [];
for (const [size, rx] of [[16, 4], [32, 8], [48, 12]]) icoImages.push({ size, png: await renderIcon(size, rx) });
writeFileSync(join(pub, 'favicon.ico'), toIco(icoImages));

await browser.close();
console.log('Wrote public/og.png, public/apple-touch-icon.png and public/favicon.ico');
