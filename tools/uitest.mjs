// The website in a browser (npm run test:ui): the front page on a laptop and a phone, and every other page loaded
// once, against the real server (README "Muse only: the upload version removed"). Playwright's Chromium is
// preinstalled; never run `playwright install`.
//
//   node tools/uitest.mjs           run the checks
//   node tools/uitest.mjs --shots   also write screenshots to tools/screenshots/
import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import http from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const SHOTS = process.argv.includes('--shots');
if (SHOTS) mkdirSync(join(here, 'screenshots'), { recursive: true });

let passed = 0;
const failures = [];
const check = (label, ok, detail) => {
  if (ok) passed++;
  else failures.push(label + (detail === undefined ? '' : ' — ' + detail));
};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const PORT = 4173;
const BASE = 'http://localhost:' + PORT;
const server = spawn(process.execPath, [join(root, 'server.js')], {
  env: { PATH: process.env.PATH, PORT: String(PORT), PSYCHE_APP_ORIGIN: 'http://127.0.0.1:9', PSYCHEAI_INDEXNOW: '0' }, stdio: 'ignore',
});
const up = () => new Promise(resolve => http.get(BASE + '/api/status', res => { res.resume(); resolve(res.statusCode === 200); }).on('error', () => resolve(false)));
for (let i = 0; i < 100 && !(await up()); i++) await sleep(100);

console.log('\nPsycheAI website UI test');
const browser = await chromium.launch();
try {
  for (const [name, viewport] of [['laptop', { width: 1280, height: 860 }], ['phone', { width: 390, height: 844 }]]) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const requests = [];
    page.on('request', r => requests.push(r.url()));
    await page.goto(BASE + '/', { waitUntil: 'load' });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(name + ': the front page fits the screen, with nothing to scroll sideways', overflow <= 0, String(overflow));
    check(name + ': it asks nothing of any server but this one', requests.every(u => u.startsWith(BASE)), requests.filter(u => !u.startsWith(BASE)).join());
    check(name + ': the heading and the closing box are there', await page.locator('h1').count() === 1 &&
      /Get your Psyche in Muse to get started/.test(await page.textContent('main')));

    const front = async () => page.locator('#insight-deck .is-front img').getAttribute('src');
    const first = await front();
    const loaded = await page.locator('#insight-deck .is-front img').evaluate(img => img.complete && img.naturalWidth === 1080);
    check(name + ': the front sample card is a picture, and it loads', /media\/cards\/[a-z-]+\.webp/.test(first) && loaded, first);
    const size = await page.locator('#insight-deck').evaluate(d => [d.style.getPropertyValue('--deck-w'), d.style.getPropertyValue('--deck-h')]);
    check(name + ': the deck is sized to the column, at the card\'s shape', size.every(v => /^\d+px$/.test(v)) &&
      Math.abs(parseInt(size[1], 10) / parseInt(size[0], 10) - 1920 / 1080) < 0.01, size.join());
    await page.click('.insight-deck-step[data-deck-step="1"]');
    const second = await front();
    await page.click('.insight-deck-step[data-deck-step="-1"]');
    await page.click('.insight-deck-step[data-deck-step="-1"]');
    const wrapped = await front();
    check(name + ': the arrows step through the cards and wrap round', second !== first && wrapped !== first && wrapped !== second, [first, second, wrapped].join());
    await page.click('.insight-deck-step[data-deck-step="1"]');
    await sleep(400);

    await page.click('#insight-deck .is-front');
    const open = await page.locator('#sample-card-dialog').evaluate(d => d.open);
    const full = await page.locator('#sample-card-full').getAttribute('src');
    const count = await page.textContent('#sample-card-count');
    check(name + ': the front card opens full screen, on the same card', open && full === first && /^1 \/ 5$/.test(count.trim()), [open, full, count].join());
    await page.click('.sample-card-next');
    check(name + ': and steps on from there', (await page.locator('#sample-card-full').getAttribute('src')) !== full && /^2 \/ 5$/.test((await page.textContent('#sample-card-count')).trim()));
    if (SHOTS) await page.screenshot({ path: join(here, 'screenshots', 'front-card-' + name + '.png') });
    await page.keyboard.press('Escape');
    check(name + ': Escape closes it', !(await page.locator('#sample-card-dialog').evaluate(d => d.open)));

    // The sample reports open in a pop-up framed from the app (a stand-in here), and a click outside closes it.
    await context.route('https://app.psycheai.io/**', r => r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html><title>stand-in</title><p>A sample report</p>' }));
    for (const [link, url] of [['#insight-sample', 'https://app.psycheai.io/sample'], ['#p-together a[data-report]', 'https://app.psycheai.io/together/sample']]) {
      const tabs = context.pages().length;
      await page.click(link);
      await sleep(300);
      const shown = await page.locator('#report-dialog').evaluate(d => d.open);
      const src = await page.locator('#report-dialog-frame').getAttribute('src');
      const framed = page.frames().some(f => f.url() === url);
      if (SHOTS) await page.screenshot({ path: join(here, 'screenshots', 'front-report-' + name + '.png') });
      await page.mouse.click(4, Math.round(viewport.height / 2));
      const closed = !(await page.locator('#report-dialog').evaluate(d => d.open));
      check(name + ': ' + link + ' opens its sample report in a pop-up, not a new tab, and a click outside closes it',
        shown && src === url && framed && context.pages().length === tabs && closed, [shown, src, framed, closed].join());
    }

    await page.click('#hero-copy');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    check(name + ': the copy button copies the prompt for Muse', copied.trim() === 'Install https://psycheai.io/skill and generate my Psyche', copied);
    if (SHOTS) await page.screenshot({ path: join(here, 'screenshots', 'front-' + name + '.png'), fullPage: true });
    check(name + ': no errors on the front page', !errors.length, errors.join(' | '));
    await context.close();
  }

  // Without JavaScript the page still says everything, and the front card still shows.
  {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(BASE + '/');
    const visible = await page.locator('#insight-deck .insight-preview').first().isVisible();
    check('without JavaScript the front page still shows a sample card and the prompt', visible &&
      /Install https:\/\/psycheai\.io\/skill and generate my Psyche/.test(await page.textContent('main')));
    await context.close();
  }

  // Every other page loads without an error or a blocked resource.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const pages = readdirSync(join(root, 'docs')).filter(f => f.endsWith('.html') && f !== 'index.html').map(f => f.replace(/\.html$/, ''));
    const bad = [];
    for (const name of pages) {
      const errors = [];
      const onError = e => errors.push(e.message || e.text());
      const onConsole = m => { if (m.type() === 'error') errors.push(m.text()); };
      const onFail = r => errors.push('failed ' + r.url());
      page.on('pageerror', onError); page.on('console', onConsole); page.on('requestfailed', onFail);
      const response = await page.goto(BASE + '/' + (name === 'muse' ? 'muse.html' : name), { waitUntil: 'load' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if ((response.status() !== 200 && name !== '404') || errors.length || overflow > 0) bad.push(name + ': ' + response.status() + ' ' + errors.join(' ') + (overflow > 0 ? ' overflow ' + overflow : ''));
      page.off('pageerror', onError); page.off('console', onConsole); page.off('requestfailed', onFail);
    }
    check('every page loads on a phone with no error, no failed request and nothing to scroll sideways', pages.length > 60 && !bad.length, bad.slice(0, 10).join(' | '));
    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}

if (failures.length) {
  console.error('\n' + failures.length + ' failed, ' + passed + ' passed:');
  for (const failure of failures) console.error('  ✗ ' + failure);
  process.exit(1);
}
console.log('\n  ' + passed + ' checks passed\n');
