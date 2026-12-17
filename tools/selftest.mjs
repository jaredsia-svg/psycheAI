// The website's own checks (npm test): psycheai.io is a set of pages plus the addresses Muse and the products use,
// passed on to app.psycheai.io (README "Muse only: the upload version removed", 16 Dec 2026). This starts the server
// against a stand-in for the app and checks what each address answers, then reads every page in docs/ for what it
// must and must not say. tools/uitest.mjs drives the front page in a browser.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import http from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const docs = join(root, 'docs');
const require = createRequire(import.meta.url);

let passed = 0;
const failures = [];
const check = (label, ok, detail) => {
  if (ok) passed++;
  else failures.push(label + (detail === undefined ? '' : ' — ' + detail));
};
const read = file => readFileSync(join(root, file), 'utf8');
const pages = readdirSync(docs).filter(f => f.endsWith('.html')).sort();
const html = Object.fromEntries(pages.map(f => [f.replace(/\.html$/, ''), readFileSync(join(docs, f), 'utf8')]));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

console.log('\nPsycheAI website self-test');

// ---------- the upload version is gone ----------
//
// Nothing the upload version ran is left to be served or required: its scripts, its pages, its server modules and its
// dependencies (README "Muse only: the upload version removed").
{
  const gone = ['docs/app.js', 'docs/zip.js', 'docs/instagram.js', 'docs/supplement.js', 'docs/whatsapp.js', 'docs/digest.js',
    'docs/card.js', 'docs/llm.js', 'docs/pdf.js', 'docs/report-pdf.js', 'docs/reportshape.js', 'docs/early.js', 'docs/prices.js',
    'docs/copy.js', 'docs/character-art.js', 'docs/sample.json', 'docs/sample-cards.json', 'docs/vendor', 'docs/guide',
    'lib/provider.js', 'lib/gemini.js', 'lib/claude.js', 'lib/grok.js', 'lib/mock.js', 'lib/prompts.js', 'lib/stripe.js',
    'lib/links.js', 'lib/syncbox.js', 'lib/museimport.js', 'lib/musepdf.js', 'lib/referral.js', 'lib/askcredits.js', 'lib/promo.js']
    .filter(f => existsSync(join(root, f)));
  check('the upload version\'s scripts, pages and server modules are gone', !gone.length, gone.join(', '));
  const pkg = JSON.parse(read('package.json'));
  check('the server has no dependencies: no model SDKs and no Stripe', !pkg.dependencies || !Object.keys(pkg.dependencies).length,
    JSON.stringify(pkg.dependencies));
  const server = read('server.js');
  check('server.js requires only the modules a plain website needs',
    [...server.matchAll(/require\('\.\/lib\/([a-z]+)'\)/g)].map(m => m[1]).sort().join() === 'indexnow,ratelimit,staticfiles,stats,store,version',
    [...server.matchAll(/require\('\.\/lib\/([a-z]+)'\)/g)].map(m => m[1]).join());
  check('no page loads a script but the front page\'s two and the copy button',
    pages.every(p => [...html[p.replace(/\.html$/, '')].matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].every(m => ['copybutton.js', 'front.js'].includes(m[1]))));
}

// ---------- the server, against a stand-in for app.psycheai.io ----------
const app = http.createServer((req, res) => {
  const seen = { method: req.method, url: req.url, edge: req.headers['x-psyche-edge'] || null, ip: req.headers['x-psyche-client-ip'] || null, cookie: req.headers.cookie || null };
  if (req.url === '/install') { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('install:' + (req.headers['user-agent'] || '')); return; }
  const headers = { 'Content-Type': 'application/json', 'Content-Security-Policy': "default-src 'none'" };
  if (req.url.startsWith('/pair')) headers['Set-Cookie'] = ['pp_pair=abc; Path=/pair; HttpOnly', 'other=1'];
  if (req.url === '/party/old') { res.writeHead(302, { Location: 'http://127.0.0.1:' + app.address().port + '/party/new' }); res.end(); return; }
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => { res.writeHead(200, headers); res.end(JSON.stringify({ ...seen, body })); });
});
await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));
const APP = 'http://127.0.0.1:' + app.address().port;
const PORT = 4211;
const EDGE = 'e'.repeat(40);
const child = spawn(process.execPath, [join(root, 'server.js')], {
  env: { PATH: process.env.PATH, PORT: String(PORT), PSYCHE_APP_ORIGIN: APP, PSYCHEAI_MUSE_INSTALL_URL: APP + '/install',
    PSYCHE_EDGE_SECRET: EDGE, PSYCHEAI_STATS_TOKEN: 's'.repeat(32), PSYCHEAI_CANONICAL_HOST: 'psycheai.io', PSYCHEAI_INDEXNOW: '0' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
child.stdout.on('data', c => { log += c; });
child.stderr.on('data', c => { log += c; });
const get = (path, opts = {}) => new Promise(resolve => {
  const req = http.request({ port: PORT, path, method: opts.method || 'GET', headers: { Host: 'localhost', ...(opts.headers || {}) } }, res => {
    const chunks = [];
    res.on('data', c => chunks.push(c));
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
  });
  req.on('error', error => resolve({ status: 0, error: error.message, headers: {}, body: Buffer.alloc(0) }));
  if (opts.body) req.write(opts.body);
  req.end();
});
for (let i = 0; i < 100 && !(await get('/api/status')).status; i++) await sleep(100);

try {
  const status = await get('/api/status');
  const s = JSON.parse(status.body.toString());
  check('/api/status says only that the site is up, and its release', status.status === 200 &&
    JSON.stringify(Object.keys(s)) === '["ready","build"]' && s.ready === true && JSON.stringify(Object.keys(s.build)) === '["version"]', status.body.toString());

  // Every page, served at its address without .html, with the security headers.
  const bad = [];
  for (const p of pages) {
    const name = p.replace(/\.html$/, '');
    if (name === '404' || name === 'muse') continue;    // /muse is the install link, checked below
    const r = await get(name === 'index' ? '/' : '/' + name);
    if (r.status !== 200 || !/text\/html/.test(r.headers['content-type'] || '')) bad.push(name + ':' + r.status);
  }
  check('every page in docs/ is served at its own address', !bad.length && pages.length > 60, bad.join(', '));

  const front = await get('/');
  const csp = front.headers['content-security-policy'] || '';
  check('the site\'s policy allows its own scripts and styles only: no Stripe, no inline anything, frames only from the app (the sample reports)',
    /script-src 'self'(;|$)/.test(csp) && /style-src 'self'(;|$)/.test(csp) && !/stripe|unsafe-inline|unsafe-eval|blob:/.test(csp) &&
    /frame-ancestors 'none'/.test(csp) && /frame-src https:\/\/app\.psycheai\.io(;|$)/.test(csp), csp);
  check('and the other security headers', front.headers['x-content-type-options'] === 'nosniff' && front.headers['x-frame-options'] === 'DENY' &&
    /geolocation=\(\)/.test(front.headers['permissions-policy']) && /payment=\(\)/.test(front.headers['permissions-policy']) &&
    !front.headers['strict-transport-security'], JSON.stringify(front.headers));
  check('HSTS only over TLS', /max-age=31536000/.test((await get('/', { headers: { 'X-Forwarded-Proto': 'https' } })).headers['strict-transport-security'] || ''));
  check('no page sets a cookie (the privacy policy says there are none of its own)', !front.headers['set-cookie'] && !(await get('/faq')).headers['set-cookie']);
  const brotli = await get('/', { headers: { 'Accept-Encoding': 'br' } });
  check('pages go out compressed, and the same bytes come back out', brotli.headers['content-encoding'] === 'br' &&
    zlib.brotliDecompressSync(brotli.body).toString() === front.body.toString().replace(/\.(js|css)\?v=[0-9a-f]{12}/g, (m) => m));
  check('the front page links its script and stylesheet with a fingerprint', /src="front\.js\?v=[0-9a-f]{12}"/.test(front.body) &&
    /href="styles\.css\?v=[0-9a-f]{12}"/.test(front.body), front.body.toString().match(/(src|href)="[a-z]+\.(js|css)[^"]*"/g));
  const etag = front.headers.etag;
  check('a page answers 304 when the browser\'s copy is current', etag && (await get('/', { headers: { 'If-None-Match': etag } })).status === 304);

  const missing = await get('/no-such-page');
  check('an address that names no page gets the site\'s own Page not found', missing.status === 404 && /Page not found/.test(missing.body));
  check('a missing file of any other kind is a plain 404', (await get('/nope.js')).status === 404);
  check('a malformed path is a client error, and the server keeps running', (await get('/%')).status === 400 && (await get('/api/status')).status === 200);
  check('nothing outside docs/ is served', ![200].includes((await get('/../server.js')).status) && !(await get('/%2e%2e/server.js')).body.toString().includes('createServer'));

  // The upload version's addresses.
  const api = await get('/api/analyse', { method: 'POST', body: '{}' });
  check('the upload version\'s API routes answer 410 Gone, saying where PsycheAI is made now', api.status === 410 && /Meta Muse/.test(api.body),
    api.status + ' ' + api.body);
  const importGuide = await get('/api/import/guide');
  check('including the old Muse import routes', importGuide.status === 410, String(importGuide.status));
  const moved = {
    '/download-instagram-data': '/', '/instagram-data-download-help': '/', '/personality-read-from-your-exports': '/',
    '/personality-report-from-google-takeout': '/', '/whatsapp-chat-analysis': '/', '/instagram-chat-analyzer': '/',
    '/sample-report': '/muse-sample', '/sample-report.md': '/muse-sample', '/report-pdf.html': '/muse-sample', '/download-instagram-data.html': '/',
  };
  const wrong = [];
  for (const [from, to] of Object.entries(moved)) {
    const r = await get(from);
    if (r.status !== 301 || r.headers.location !== to) wrong.push(from + ' → ' + r.status + ' ' + r.headers.location);
  }
  check('the upload version\'s pages move permanently to where their readers are served now', !wrong.length, wrong.join(', '));
  const card = await get('/c/AbCdEfGhIj');
  check('an old short card link goes to the front page', card.status === 301 && card.headers.location === '/', JSON.stringify(card.headers));
  const retired = await get('/totoro-personality');
  check('a retired character\'s page still goes to the closest one', retired.status === 301 && /^\/[a-z-]+$/.test(retired.headers.location || ''),
    retired.status + ' ' + retired.headers.location);

  // Muse's addresses.
  const sample = await get('/muse-sample');
  check('/muse-sample goes to the sample report at app.psycheai.io', sample.status === 302 && sample.headers.location === 'https://app.psycheai.io/sample');
  const together = await get('/psyche-together');
  check('/psyche-together goes to its page at app.psycheai.io', together.status === 302 && together.headers.location === 'https://app.psycheai.io/psyche-together');
  const skill = await get('/skill', { headers: { 'User-Agent': 'MuseBot' } });
  check('/skill gives Muse the app\'s install answer, as the app gave it to this caller', skill.status === 200 && skill.body.toString() === 'install:MuseBot',
    skill.status + ' ' + skill.body);
  check('/muse does the same', (await get('/muse', { headers: { 'User-Agent': 'x' } })).body.toString() === 'install:x');
  const skillPage = await get('/skill', { headers: { 'Sec-Fetch-Dest': 'document', Accept: 'text/html' } });
  check('a person\'s browser at /skill gets the PsycheAI in Muse page', skillPage.status === 200 && /<html/.test(skillPage.body) && skillPage.body.toString() === (await get('/muse.html')).body.toString());

  const party = JSON.parse((await get('/party/abc?x=1', { headers: { Cookie: 'pp_pair=zzz; other=2', 'X-Forwarded-For': '203.0.113.9' } })).body.toString());
  check('/party is passed to the app, with the edge secret and the player\'s own address', party.url === '/party/abc?x=1' && party.edge === EDGE && party.ip,
    JSON.stringify(party));
  check('and no cookie reaches the app from a Party page', party.cookie === null, String(party.cookie));
  const partyRes = await get('/party');
  check('the app\'s page keeps its own policy, not this site\'s', partyRes.headers['content-security-policy'] === "default-src 'none'", partyRes.headers['content-security-policy']);
  const pair = await get('/pair/x', { headers: { Cookie: 'pp_pair=zzz; other=2' } });
  const pairSeen = JSON.parse(pair.body.toString());
  check('/pair passes its own sign-in cookie both ways, and nothing else', pairSeen.cookie === 'pp_pair=zzz' &&
    JSON.stringify(pair.headers['set-cookie']) === JSON.stringify(['pp_pair=abc; Path=/pair; HttpOnly']), JSON.stringify([pairSeen.cookie, pair.headers['set-cookie']]));
  check('/pair\'s page alone may ask for the phone\'s location, on a tap', /geolocation=\(self\)/.test(pair.headers['permissions-policy']) &&
    /geolocation=\(\)/.test(partyRes.headers['permissions-policy']));
  const post = JSON.parse((await get('/party-skill/x', { method: 'POST', body: 'hello' })).body.toString());
  check('a POST to the party skill is passed on with its body', post.method === 'POST' && post.body === 'hello', JSON.stringify(post));
  const redirect = await get('/party/old');
  check('the app\'s own redirects stay on this address', redirect.status === 302 && redirect.headers.location === '/party/new', redirect.headers.location);
  check('/sync and a character page are passed on too', JSON.parse((await get('/sync')).body).url === '/sync' &&
    JSON.parse((await get('/quiz/character/mulan')).body).url === '/quiz/character/mulan');
  const syncRoomPost = JSON.parse((await get('/sync/room/data/' + 'a'.repeat(64), { method: 'POST', body: '{}' })).body.toString());
  check('Psyche Sync\'s page and its calls (/sync/room, /sync/room/<call>/<id>) are passed on, and nothing else under /sync', JSON.parse((await get('/sync/room')).body).url === '/sync/room' &&
    syncRoomPost.method === 'POST' && syncRoomPost.url === '/sync/room/data/' + 'a'.repeat(64) && (await get('/sync/other/thing')).status === 404, JSON.stringify(syncRoomPost));

  // The operator's totals.
  check('the day totals need the token', (await get('/api/stats')).status === 401 &&
    (await get('/api/stats', { headers: { Authorization: 'Bearer ' + 's'.repeat(32) } })).status === 200);

  // One address.
  const onrender = await get('/faq?x=1', { headers: { Host: 'psycheai-x.onrender.com' } });
  check('a page at onrender.com moves to the same path on psycheai.io', onrender.status === 301 && onrender.headers.location === 'https://psycheai.io/faq?x=1',
    onrender.status + ' ' + onrender.headers.location);

  // Markdown twins.
  const md = await get('/faq', { headers: { Accept: 'text/markdown' } });
  check('a guide asked for as Markdown comes as its Markdown copy, naming the page as canonical',
    md.status === 200 && /text\/markdown/.test(md.headers['content-type']) && /^---/.test(md.body.toString()), md.headers['content-type']);
} finally {
  child.kill();
  app.close();
}
check('the server logged no error', !/unhandled|Error/.test(log), log.slice(0, 400));

// ---------- the keep-alive timeouts the reverse proxy assumes ----------
{
  const timeouts = env => JSON.parse(execFileSync(process.execPath, ['-e',
    'const s = require(' + JSON.stringify(join(root, 'server.js')) + '); process.stdout.write(JSON.stringify([s.server.keepAliveTimeout, s.server.headersTimeout]))'],
  { env: { PATH: process.env.PATH, ...env } }).toString());
  check('idle keep-alive sockets outlive the proxy\'s reuse window, and the header timeout stays above it',
    JSON.stringify(timeouts({})) === '[120000,125000]' && JSON.stringify(timeouts({ PSYCHEAI_KEEPALIVE_MS: '30000' })) === '[30000,35000]');
}

// ---------- the front page ----------
{
  const front = html.index;
  check('the front page is static: its words are in the HTML, readable without JavaScript',
    /Get your <span class="accent">Psyche<\/span> in Muse to get started/.test(front) && /How it works/.test(front) && /<pre[^>]*>[^<]*Install https:\/\/psycheai\.io\/skill/.test(front));
  check('it offers nothing to upload', !/type="file"|Load your data|Download your Instagram data|\.zip/.test(front));
  const cards = [...front.matchAll(/<img src="media\/cards\/([a-z-]+)\.webp" alt="[^"]+" width="1080" height="1920"/g)].map(m => m[1]);
  check('the sample cards are pictures, each one there', cards.length === 5 && cards.every(c => existsSync(join(docs, 'media', 'cards', c + '.webp'))), cards.join());
  check('the full-screen view of a card is in the page', /id="sample-card-dialog"/.test(front) && /id="sample-card-full"/.test(front));
  check('its offer in the search data is free', /"price": ?"0"/.test(front) && !/"price": ?"[1-9]/.test(front));
}

// ---------- every page ----------
{
  const inline = pages.filter(p => /\sstyle="/.test(html[p.replace(/\.html$/, '')]) || /<script(?![^>]*(src=|type="application\/ld\+json"))[^>]*>/.test(html[p.replace(/\.html$/, '')]));
  check('no page has an inline style or script, which the policy would block', !inline.length, inline.join(', '));
  const broken = [];
  for (const p of pages) {
    for (const m of html[p.replace(/\.html$/, '')].matchAll(/(?:src|href|poster)="([^"#?]+)/g)) {
      const u = m[1];
      if (/^(https?:|mailto:|data:|\/\/)/.test(u)) continue;
      const file = u.replace(/^\//, '');
      if (!file) continue;
      const served = ['party', 'pair', 'skill', 'muse', 'muse-sample', 'psyche-together'].includes(file) || existsSync(join(docs, file)) || existsSync(join(docs, file + '.html'));
      if (!served) broken.push(p + ' → ' + u);
    }
  }
  check('every link and picture on every page goes somewhere that exists', !broken.length, [...new Set(broken)].slice(0, 20).join(', '));
  const upload = pages.filter(p => /Download your Instagram data|Load your data|load your files|upload your (export|data|files)/i.test(html[p.replace(/\.html$/, '')]));
  check('no page asks anyone to download or load their data', !upload.length, upload.join(', '));
  const noCanonical = pages.filter(p => p !== '404.html' && !/<link rel="canonical" href="https:\/\/psycheai\.io\//.test(html[p.replace(/\.html$/, '')]));
  check('every page names its canonical address on psycheai.io', !noCanonical.length, noCanonical.join(', '));
  const sitemap = read('docs/sitemap.xml');
  const listed = [...sitemap.matchAll(/<loc>https:\/\/psycheai\.io\/([^<]*)<\/loc>/g)].map(m => m[1]);
  const notThere = listed.filter(s => s && s !== 'party' && !existsSync(join(docs, s + '.html')));
  check('the sitemap lists only pages that exist', listed.length > 50 && !notThere.length, notThere.join(', '));
  const cssBytes = readFileSync(join(docs, 'styles.css')).length;
  check('the stylesheet holds only what the pages use (README "The stylesheet, cut to what the pages use")', cssBytes < 100000, String(cssBytes));
  check('llms.txt names no removed page', !/sample-report|download-instagram-data|instagram-chat-analyzer|whatsapp-chat-analysis/.test(read('docs/llms.txt')));
}

// ---------- no therapy claims ----------
//
// Several US states restrict AI therapy, and PsycheAI is coaching and insight. Disclaimers ("not a diagnosis") are
// fine; these phrases are not, anywhere a reader, a search engine or a reel's viewer meets.
{
  const CLINICAL = /\b(AI therapist|AI therapy|therapy app|therapist in your pocket|mental health (app|coach|treatment)|clinically proven|(treats?|cures?) (your|anxiety|depression)|diagnoses? (you|your))\b/i;
  const surfaces = readdirSync(docs).filter(f => /\.(html|md|txt)$/.test(f)).map(f => 'docs/' + f)
    .concat(existsSync(join(root, 'marketing', 'INSTAGRAM.md')) ? ['marketing/INSTAGRAM.md'] : []);
  const hits = surfaces.filter(f => CLINICAL.test(read(f)));
  check('no page or caption claims therapy, treatment or a diagnosis', surfaces.length > 60 && !hits.length, hits.join());
}

// ---------- the policies say what the server does ----------
{
  const privacy = html.privacy;
  check('the privacy policy says the site reads nothing and sets no cookies of its own',
    /Nothing of yours/.test(privacy) && /no cookies of its own/.test(privacy) && /muse-privacy/.test(privacy));
  check('it names the pages passed through to app.psycheai.io', /psycheai\.io\/party/.test(privacy) && /psycheai\.io\/pair/.test(privacy) && /app\.psycheai\.io/.test(privacy));
  check('it says the upload version is gone and what happened to its records', /That version is gone/.test(privacy) && existsSync(join(root, 'tools', 'forget-upload-records.mjs')));
  check('the policies no longer describe paying on this website', !/Stripe|US\$5|re-run :|Ask PsycheAI questions,? five/.test(html.terms + html.refunds + html.privacy));
}

// ---------- the search pages are current ----------
{
  let out = '';
  try { out = execFileSync(process.execPath, [join(root, 'tools', 'seo-pages.mjs'), '--check'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (error) { out = String(error.stderr || error.message); }
  check('the search pages, sitemap and llms.txt are up to date (node tools/seo-pages.mjs)', /up to date/.test(out), out.trim());
  check('the FAQ is built from tools/seo/faq.html, and its questions are the FAQ data',
    /Can I still make a Psyche on this website\?/.test(html.faq) && /"@type":"FAQPage"/.test(html.faq) && !/Save a backup|Restore/.test(html.faq));
}

// ---------- a scene for every character ----------
{
  const sandbox = { window: {} };
  sandbox.window.window = sandbox.window;
  const { runInNewContext } = await import('node:vm');
  runInNewContext(read('tools/seo/character-art.js'), sandbox.window);
  runInNewContext(read('tools/seo/copy.js'), sandbox.window);
  const Copy = sandbox.window.PsycheCopy;
  const pagesWithArt = ['mulan', 'odysseus', 'rapunzel', 'sherlock-holmes', 'the-tin-man', 'dr-watson'].filter(n => /<svg[^>]*class="[^"]*seo-art/.test(html[n + '-personality']));
  check('the character pages carry their scene', Copy && typeof Copy.characterArt === 'function' && pagesWithArt.length === 6, pagesWithArt.join());
  const pagesWith = ['characters', 'mulan-personality', 'odysseus-personality', 'rapunzel-personality', 'sherlock-holmes-personality', 'the-tin-man-personality', 'dr-watson-personality']
    .filter(n => html[n].includes('<h2>Play it with your friends</h2>') && html[n].includes('<a class="btn" href="/party">Start a Psyche Party</a>'));
  check('the character pages and /characters lead to Psyche Party, whose finale is which character each friend is', pagesWith.length === 7, pagesWith.join(', '));
}

// ---------- the kept modules ----------
{
  const ratelimit = require(join(root, 'lib', 'ratelimit.js'));
  check('one route is rate limited here, the day totals', JSON.stringify(Object.keys(ratelimit.LIMITS)) === '["stats"]', Object.keys(ratelimit.LIMITS).join());
  const key = ratelimit.clientKey({ headers: { 'x-forwarded-for': '1.2.3.4, 198.51.100.7' }, socket: { remoteAddress: '10.0.0.1' } });
  check('a caller is counted by the address the proxy saw, never the one they claim', !String(key).includes('1.2.3.4'), String(key));
  // The privacy page: "a scrambled code of your IP address, for up to an hour".
  ratelimit.reset();
  ratelimit.take('stats', '198.51.100.7');
  const kept = ratelimit.keys();
  const realNow = Date.now;
  Date.now = () => realNow() + ratelimit.LIMITS.stats.windowMs + 1000;
  ratelimit.take('stats', '203.0.113.9');
  const later = ratelimit.keys();
  Date.now = realNow;
  ratelimit.reset();
  check('the rate limit keeps a scrambled code of the address, never the address, and forgets it after a quiet window',
    kept.length === 1 && !kept[0].includes('198.51.100.7') && later.length === 1 && later[0] !== kept[0]
    && /A scrambled code of your IP address, for up to an hour/.test(html.privacy), kept.concat(later).join());
  const store = require(join(root, 'lib', 'store.js'));
  const [set, got] = await store.run([['SET', 'k', 'v'], ['GET', 'k']]);
  check('the store works in memory without Upstash', set === 'OK' && got === 'v');
}

// ---------- no real people in the repo ----------
//
// Test data and design notes have come from real reads (README "No real people in the repo"). Words known to name a
// real person are listed only as the start of their SHA-256, so this file doesn't name them either; add one by hashing
// it lowercased. Every text file is checked, word by word.
{
  const PRIVATE = new Set(['1f5c9a8d07af85c2b8992d6e', '23eb127b3caf920d3dd72f83', '369e7b487eb86f9c8dd5b65c', 'f9a9c990d42b12aacb52c5b1',
    '3f28dff1805f44c307cdff6a', '76d24e823b5a446d0c2c089d', 'b28623d7457d535874ee73a4']);
  const found = [];
  const walk = dir => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules', '.cache', 'screenshots'].includes(e.name)) continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!/\.(js|mjs|cjs|py|md|json|html|css|xml|txt|yaml|yml|svg)$/.test(e.name)) continue;
      const words = new Set(readFileSync(p, 'utf8').toLowerCase().match(/[a-z0-9_]+/g) || []);
      for (const w of words) if (PRIVATE.has(createHash('sha256').update(w).digest('hex').slice(0, 24))) found.push(p.slice(root.length + 1));
    }
  };
  walk(root);
  check('no word known to name a real person is anywhere in the repo (listed here only as hashes)', !found.length, [...new Set(found)].join(', '));
}

if (failures.length) {
  console.error('\n' + failures.length + ' failed, ' + passed + ' passed:');
  for (const failure of failures) console.error('  ✗ ' + failure);
  process.exit(1);
}
console.log('\n  ' + passed + ' checks passed\n');
