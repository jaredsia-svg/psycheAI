// PsycheAI's website, psycheai.io (README "Muse only: the upload version removed", 16 Dec 2026).
//
// Every Psyche is made in Meta Muse, by the PsycheAI skill, so this server is a plain website: the pages in docs/,
// served as they are, plus the addresses Muse and the products use, passed on to app.psycheai.io (psycheai-app):
// the install link (/skill, /muse), Psyche Party (/party, /party-skill), Psyche Pair (/pair), the Psyche Together
// page and the sample report. It reads, writes and keeps nothing of anyone's; the only stored thing is the old
// day totals (lib/stats.js), behind a token.
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const stats = require('./lib/stats');
const store = require('./lib/store');
const rateLimit = require('./lib/ratelimit');
const version = require('./lib/version');
const indexNow = require('./lib/indexnow');
const staticFiles = require('./lib/staticfiles');

// Where psycheai.io/muse leads: the skill's install link (psycheai-app).
const MUSE_INSTALL_URL = process.env.PSYCHEAI_MUSE_INSTALL_URL || 'https://app.psycheai.io/install';
const MUSE_SAMPLE_URL = 'https://app.psycheai.io/sample';
const BUILD = version.describe();
const ROOT = path.join(__dirname, 'docs');
const PORT = Number(process.env.PORT) || 3000;
const SITE_ORIGIN = 'https://psycheai.io';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

function sendJson(response, status, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  response.end(body);
}

// ---------- security headers ----------
//
// On every response. The site is self-contained: every script is a file in docs/ (copybutton.js and front.js), no
// inline <script>, style attribute, web font from elsewhere, analytics or CDN.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  // The sample reports open in a pop-up on the front page (docs/front.js), framed from the app.
  "frame-src https://app.psycheai.io",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function applySecurityHeaders(request, response) {
  response.setHeader('Content-Security-Policy', CSP);
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  // Everything refused except autoplay for the site's own silent videos; /pair's page may ask for the phone's
  // location on a tap (partyProxy).
  response.setHeader('Permissions-Policy', [
    'accelerometer=()', 'autoplay=(self)', 'camera=()', 'display-capture=()', 'encrypted-media=()', 'geolocation=()',
    'gyroscope=()', 'idle-detection=()', 'local-fonts=()', 'magnetometer=()', 'microphone=()', 'midi=()', 'payment=()',
    'screen-wake-lock=()', 'serial=()', 'usb=()', 'xr-spatial-tracking=()',
  ].join(', '));
  // HSTS only over TLS: on plain http it would lock a developer's localhost to https for a year.
  const proto = String(request.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  if (proto === 'https' || Boolean(request.socket && request.socket.encrypted)) {
    response.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
}

// ---------- old addresses ----------
//
// Pages of retired characters, to the closest one still in the catalogue.
const RETIRED_PAGES = {
  'totoro-personality': 'characters',
  // Their public-domain replacements in the same slots (21 October 2026);
  // Woody's went to Dr Watson, whose page is back (15 December 2026).
  'woody-personality': 'characters', 'iron-man-personality': 'odysseus-personality',
  'batman-personality': 'sherlock-holmes-personality',
  // Only the five the marketing shows keep a page (21 October 2026); the rest
  // of the catalogue's pages go to the list.
  'elsa-personality': 'characters',
  'moana-personality': 'characters',
  'simba-personality': 'characters',
  'judy-hopps-personality': 'characters',
  'nick-wilde-personality': 'characters',
  'baymax-personality': 'characters',
  'buzz-lightyear-personality': 'characters',
  'wall-e-personality': 'the-tin-man-personality',
  'remy-personality': 'characters',
  'joy-personality': 'characters',
  'captain-america-personality': 'characters',
  'spider-man-personality': 'characters',
  'hulk-personality': 'characters',
  'wonder-woman-personality': 'characters',
  'pikachu-personality': 'characters',
  'princess-peach-personality': 'characters',
  'shrek-personality': 'characters',
  'po-personality': 'characters',
  'hiccup-personality': 'characters',
  'hermione-granger-personality': 'characters',
  'sailor-moon-personality': 'characters',
  'hello-kitty-personality': 'characters',
  'kuromi-personality': 'characters',
};

// The upload version's pages (README "Muse only: the upload version removed"): each to where its reader is best served
// now, so a search result or an old link lands somewhere useful rather than on the 404.
const MOVED_PAGES = {
  'download-instagram-data': '/', 'instagram-data-download-help': '/', 'personality-read-from-your-exports': '/',
  'personality-report-from-google-takeout': '/', 'whatsapp-chat-analysis': '/', 'instagram-chat-analyzer': '/',
  'report-pdf': '/muse-sample', 'sample-report': '/muse-sample',
};

// One address for the site: a page asked for at <service>.onrender.com goes to psycheai.io (PSYCHEAI_CANONICAL_HOST).
const CANONICAL_HOST = String(process.env.PSYCHEAI_CANONICAL_HOST || '').trim().toLowerCase();
function canonicalRedirect(request) {
  if (!CANONICAL_HOST || (request.method !== 'GET' && request.method !== 'HEAD')) return null;
  const host = String(request.headers.host || '').toLowerCase().split(':')[0];
  if (!host.endsWith('.onrender.com') || host === CANONICAL_HOST) return null;
  const target = String(request.url || '/');
  if (!target.startsWith('/') || target.startsWith('//') || target.startsWith('/api/')) return null;
  return 'https://' + CANONICAL_HOST + target;
}

const server = http.createServer((request, response) => {
  applySecurityHeaders(request, response);
  const moved = canonicalRedirect(request);
  if (moved) {
    response.writeHead(301, { Location: moved, 'Cache-Control': 'public, max-age=86400' });
    response.end();
    return;
  }
  // A malformed path (GET /%) is a client error, never a crash.
  let route;
  let url;
  try {
    url = new URL(request.url, 'http://localhost');
    route = decodeURIComponent(url.pathname);
    if (route.includes('\0')) throw new URIError('NUL in path');
  } catch (error) {
    sendJson(response, 400, { error: 'That is not a valid request path.' });
    return;
  }
  try {
    routeRequest(route, url, request, response);
  } catch (error) {
    console.error('[' + route + '] unhandled: ' + (error && error.message ? error.message : error));
    if (!response.headersSent) sendJson(response, 500, { error: 'Something went wrong on the server.' });
    else response.end();
  }
});

// psycheai.io/muse and /skill: app.psycheai.io/install's answer, as it would give it to this caller; if the app can't
// be reached, a 302 there instead, so the link still works.
const MUSE_FORWARD = ['user-agent', 'accept', 'accept-language', 'sec-fetch-dest'];
async function museInstall(request, response) {
  const headers = {};
  for (const h of MUSE_FORWARD) if (request.headers[h]) headers[h] = request.headers[h];
  try {
    const upstream = await fetch(MUSE_INSTALL_URL, { headers, redirect: 'follow', signal: AbortSignal.timeout(6000) });
    if (!upstream.ok) throw new Error('status ' + upstream.status);
    const body = Buffer.from(await upstream.arrayBuffer());
    response.writeHead(200, { 'Content-Type': upstream.headers.get('content-type') || 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store', Vary: 'User-Agent, Accept, Sec-Fetch-Dest', 'Content-Length': body.length });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    response.writeHead(302, { Location: MUSE_INSTALL_URL, 'Cache-Control': 'no-store' });
    response.end();
  }
}

// Psyche Party's game, Psyche Pair and the party skill, served by app.psycheai.io and passed through here, so players
// see psycheai.io the whole time. The app counts its limits by the player's own address, which it trusts only with
// the shared PSYCHE_EDGE_SECRET (the same value on both services).
const PARTY_APP = process.env.PSYCHE_APP_ORIGIN || 'https://app.psycheai.io';
// 11 Dec 2026: /party-skill too, so the invite line can name psycheai.io.
// 15 Dec 2026 (asked by Jared): /pair and /pair/* too, so Psyche Pair from the website stays on psycheai.io/pair
// (psycheai-app README "Psyche Pair from the website": its page, skill files and the locked hand-over).
const PARTY_PROXIED = /^\/(?:party(?:\/.*)?|party-skill(?:\/.*)?|pair(?:\/.*)?|quiz\/character\/[^/]+|sync(?:\/room(?:\/[a-z]+(?:\/[0-9a-f]{64})?)?)?\/?)$/i;
const PARTY_PASS = ['content-type', 'content-length', 'accept', 'accept-encoding', 'accept-language', 'user-agent', 'range', 'if-none-match', 'if-modified-since'];
const PARTY_BACK = ['content-type', 'content-length', 'content-encoding', 'cache-control', 'etag', 'last-modified', 'accept-ranges', 'content-range',
  'content-security-policy', 'location', 'vary'];
// 10 Dec 2026 (asked by Jared: taps reached the other phones slowly): one kept-open connection to the app, instead of a
// new secure handshake for each of the phones' once-a-second checks.
let partyAgent = null;
function partyProxy(request, response, url) {
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) {
    sendJson(response, 405, { error: 'Not allowed.' });
    return;
  }
  const target = new URL(url.pathname + url.search, PARTY_APP);
  const headers = {};
  for (const h of PARTY_PASS) if (request.headers[h]) headers[h] = request.headers[h];
  const edge = process.env.PSYCHE_EDGE_SECRET;
  if (edge && edge.length >= 32) {
    headers['x-psyche-edge'] = edge;
    headers['x-psyche-client-ip'] = rateLimit.clientKey(request);
  }
  // Psyche Pair signs in with its own cookie, pp_pair, set by the app for Path=/pair (16 Dec 2026: sign-in looped back
  // to the start on psycheai.io/pair because no cookie passed either way). Only that cookie, and only for /pair: none of
  // this site's own cookies reach the app, and Party still carries none.
  const pairPath = /^\/pair(?:\/|$)/i.test(url.pathname);
  if (pairPath) {
    const mine = String(request.headers.cookie || '').split(/;\s*/).filter(c => /^pp_pair=/.test(c));
    if (mine.length) headers.cookie = mine.join('; ');
  }
  const lib = target.protocol === 'http:' ? http : require('node:https');
  if (!partyAgent) partyAgent = new lib.Agent({ keepAlive: true, keepAliveMsecs: 15000, maxSockets: 64, maxFreeSockets: 16 });
  const up = lib.request(target, { method: request.method, headers, timeout: 20000, agent: partyAgent }, upstream => {
    const back = {};
    for (const h of PARTY_BACK) if (upstream.headers[h]) back[h] = upstream.headers[h];
    if (back.location) back.location = String(back.location).replace(PARTY_APP, '');      // its own redirects stay here
    if (pairPath) {
      // Psyche Pair's "Use my location" (16 Dec 2026, asked by Jared): only /pair's own page may ask the phone where it
      // is, and only when they tap; every other page here still refuses.
      const pp = response.getHeader('permissions-policy');
      if (pp) response.setHeader('Permissions-Policy', String(pp).replace('geolocation=()', 'geolocation=(self)'));
      const set = [].concat(upstream.headers['set-cookie'] || []).filter(c => /^pp_pair=/.test(c));
      if (set.length) back['set-cookie'] = set;
      if (upstream.headers['x-robots-tag']) back['x-robots-tag'] = upstream.headers['x-robots-tag'];
    }
    // The game's page carries its own policy (inline styles and script, its own fetches): this site's is taken off.
    response.removeHeader('Content-Security-Policy');
    response.writeHead(upstream.statusCode || 502, back);
    upstream.pipe(response);
  });
  up.on('timeout', () => up.destroy(new Error('timeout')));
  up.on('error', () => {
    if (!response.headersSent) sendJson(response, 502, { error: 'The party server didn\'t answer. Try again in a moment.' });
    else response.end();
  });
  if (request.method === 'POST') request.pipe(up);
  else up.end();
}

// The old day totals (lib/stats.js), for whoever runs this server, behind PSYCHEAI_STATS_TOKEN. Without the token
// set the route does not exist.
const STATS_TOKEN = String(process.env.PSYCHEAI_STATS_TOKEN || '').trim();
function handleStats(request, response, url) {
  if (!STATS_TOKEN) {
    sendJson(response, 404, { error: 'No such endpoint.' });
    return;
  }
  // The Authorization header only (October 2026): a token in the address
  // (?token=) ends up in proxy logs and browser history.
  const header = request.headers['authorization'] || '';
  const given = Buffer.from(/^Bearer\s+/i.test(header) ? header.replace(/^Bearer\s+/i, '') : '', 'utf8');
  const want = Buffer.from(STATS_TOKEN, 'utf8');
  if (given.length !== want.length || !require('node:crypto').timingSafeEqual(given, want)) {
    sendJson(response, 401, { error: 'Not authorised.' });
    return;
  }
  // ?days=N reads that far back from the store (up to 400).
  const back = Number(url.searchParams.get('days')) || stats.KEEP_DAYS;
  stats.history(back).then(days => sendJson(response, 200, {
    days, store: store.describe(),
  })).catch(() => sendJson(response, 200, { days: stats.snapshot() }));
}

function routeRequest(route, url, request, response) {
  if (route.startsWith('/api/')) {
    if (route === '/api/status' && request.method === 'GET') {
      // Only that the site is up, and its release number.
      sendJson(response, 200, { ready: true, build: { version: BUILD.version } });
      return;
    }
    if (route === '/api/stats' && request.method === 'GET') {
      const allowed = rateLimit.take('stats', rateLimit.clientKey(request));
      if (!allowed.ok) {
        response.setHeader('Retry-After', String(allowed.retryAfter));
        sendJson(response, 429, { error: 'Too many requests from this connection. Try again in ' + allowed.retryAfter + ' seconds.', retryAfter: allowed.retryAfter });
        return;
      }
      handleStats(request, response, url);
      return;
    }
    // The upload version's routes are gone: an old page or script asking is told so plainly.
    sendJson(response, 410, { error: 'PsycheAI is made in Meta Muse now. Open psycheai.io to start.' });
    return;
  }
  const get = request.method === 'GET' || request.method === 'HEAD';

  const retired = /^\/([a-z-]+-personality)(?:\.html)?\/?$/.exec(route);
  if (retired && RETIRED_PAGES[retired[1]] && get) {
    response.writeHead(301, { Location: '/' + RETIRED_PAGES[retired[1]], 'Cache-Control': 'public, max-age=86400' });
    response.end();
    return;
  }
  const old = /^\/([a-z-]+)(?:\.html|\.md)?\/?$/.exec(route);
  if (old && MOVED_PAGES[old[1]] && get) {
    response.writeHead(301, { Location: MOVED_PAGES[old[1]], 'Cache-Control': 'public, max-age=86400' });
    response.end();
    return;
  }
  // A short card link from the upload version (/c/<id>): its card isn't kept any more, so to the front page.
  if (/^\/c\/[A-Za-z0-9_-]{10}\/?$/.test(route) && get) {
    response.writeHead(301, { Location: '/', 'Cache-Control': 'public, max-age=86400' });
    response.end();
    return;
  }

  // The short install link for Muse: Muse gets the skill, a link previewer its preview; a person's browser gets the
  // PsycheAI in Muse page (docs/muse.html) at /skill itself.
  const museInBrowser = request.headers['sec-fetch-dest'] === 'document' && /text\/html/.test(String(request.headers.accept || ''));
  if (/^\/(?:muse|skill)\/?$/i.test(route) && !museInBrowser && get) {
    museInstall(request, response);
    return;
  }
  if (/^\/skill\/?$/i.test(route) && get) {
    serveStatic('/muse', request, response);
    return;
  }
  // Psyche Together's public page lives at app.psycheai.io/psyche-together.
  if (/^\/psyche-together\/?$/i.test(route) && get) {
    response.writeHead(302, { Location: 'https://app.psycheai.io/psyche-together', 'Cache-Control': 'public, max-age=3600' });
    response.end();
    return;
  }
  if (PARTY_PROXIED.test(route)) {
    partyProxy(request, response, url);
    return;
  }
  // A sample of the report file the Muse skill makes, at app.psycheai.io/sample.
  if (/^\/muse-sample\/?$/i.test(route) && get) {
    response.writeHead(302, { Location: MUSE_SAMPLE_URL, 'Cache-Control': 'public, max-age=3600' });
    response.end();
    return;
  }
  serveStatic(route, request, response);
}

function serveStatic(requestedPath, request, response) {
  // The guides are linked and indexed without their extension
  // (/instagram-personality-test), so a path with no extension that names an
  // .html page beside it is that page.
  let route = requestedPath;
  // A guide with a Markdown copy beside it (tools/seo-pages.mjs) is sent as
  // that copy to a reader that asks for Markdown and not HTML.
  const page = /^\/[a-z0-9-]+$/.test(route) ? route.slice(1) : '';
  const twin = page && fs.existsSync(path.join(ROOT, page + '.md'));
  if (twin && wantsMarkdown(request.headers.accept)) route += '.md';
  else if (page && fs.existsSync(path.join(ROOT, page + '.html'))) route += '.html';
  const target = path.join(ROOT, route === '/' ? 'index.html' : route);

  // Never serve anything outside docs/, whatever the traversal attempt.
  const resolved = path.resolve(target);
  if (resolved !== ROOT && !resolved.startsWith(ROOT + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  const type = TYPES[path.extname(resolved).toLowerCase()] || 'application/octet-stream';
  if (type.startsWith('video/')) {
    serveMedia(resolved, type, request, response);
    return;
  }
  // Compressed where the browser accepts it, and answered with a 304 when its
  // copy is current. See lib/staticfiles.js.
  // An address that names no page gets the site's own "Page not found",
  // with a way home; a missing file of any other kind, a plain 404.
  const pageLike = !path.extname(resolved) || path.extname(resolved).toLowerCase() === '.html';
  // The Markdown copy names its page as the one to index; either form of a
  // page that has both varies with what was asked for.
  const markdownOf = /^\/([a-z0-9-]+)\.md$/.exec(route);
  const extra = markdownOf ? { Link: '<' + SITE_ORIGIN + '/' + markdownOf[1] + '>; rel="canonical"', Vary: 'Accept, Accept-Encoding' }
    : twin ? { Vary: 'Accept, Accept-Encoding' } : null;
  staticFiles.send(resolved, type, request, response, extra, pageLike ? path.join(ROOT, '404.html') : null);
}

// Asked for Markdown, and ranked above HTML (or HTML not asked for at all).
function wantsMarkdown(accept) {
  const rank = type => {
    const part = String(accept || '').split(',').map(p => p.trim().split(';')).find(([t]) => t.trim().toLowerCase() === type);
    if (!part) return -1;
    const q = part.slice(1).map(p => p.trim().split('=')).find(([k]) => k === 'q');
    return q ? Number(q[1]) || 0 : 1;
  };
  const markdown = rank('text/markdown');
  return markdown > 0 && markdown > rank('text/html');
}

function serveMedia(file, type, request, response) {
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    const etag = '"' + stat.size.toString(36) + '-' + Math.floor(stat.mtimeMs).toString(36) + '"';
    const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', ETag: etag };
    if (request.headers['if-none-match'] === etag) {
      response.writeHead(304, headers).end();
      return;
    }
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
    if (!range || (!range[1] && !range[2])) {
      response.writeHead(200, { ...headers, 'Content-Length': stat.size });
      if (request.method === 'HEAD') { response.end(); return; }
      fs.createReadStream(file).on('error', () => response.destroy()).pipe(response);
      return;
    }
    // "bytes=500-" is from 500 to the end; "bytes=-500" is the last 500.
    let start = range[1] ? Number(range[1]) : Math.max(0, stat.size - Number(range[2]));
    let end = range[1] && range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1;
    if (start >= stat.size || start > end) {
      response.writeHead(416, { ...headers, 'Content-Range': 'bytes */' + stat.size }).end();
      return;
    }
    response.writeHead(206, { ...headers, 'Content-Range': 'bytes ' + start + '-' + end + '/' + stat.size,
      'Content-Length': end - start + 1 });
    if (request.method === 'HEAD') { response.end(); return; }
    // A stream error with no listener would take the whole server down.
    fs.createReadStream(file, { start, end }).on('error', () => response.destroy()).pipe(response);
  });
}

// Above Render's proxy's own keep-alive, so a reused socket is never closed under it; headersTimeout stays above.
const KEEP_ALIVE_MS = Number(process.env.PSYCHEAI_KEEPALIVE_MS) || 120000;
server.keepAliveTimeout = KEEP_ALIVE_MS;
server.headersTimeout = KEEP_ALIVE_MS + 5000;

if (require.main === module) {
  // The old day totals, restored before the port opens; bounded, so an unreachable store delays the boot by seconds.
  Promise.race([stats.hydrate().catch(() => null), new Promise(resolve => setTimeout(resolve, 6000))]).then(() => server.listen(PORT, () => {
    console.log('PsycheAI running at http://localhost:' + PORT);
    staticFiles.warm(fs.readdirSync(ROOT).map(name => path.join(ROOT, name)), file => TYPES[path.extname(file).toLowerCase()] || '');
    console.log('  Build: ' + [BUILD.version && 'v' + BUILD.version, BUILD.shortCommit, BUILD.branch, BUILD.platform].filter(Boolean).join(' · '));
    // Search engines told which pages this deploy changed (lib/indexnow.js).
    indexNow.afterDeploy({ root: ROOT, store, mock: String(process.env.PSYCHEAI_MOCK || '') === '1' });
  }));
  for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => { stats.flush(); process.exit(0); });
}

module.exports = { server, canonicalRedirect, CSP, MOVED_PAGES };
