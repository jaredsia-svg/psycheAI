#!/usr/bin/env node
// Deletes the records the website's upload version kept in Upstash, which nothing reads since it was removed
// (16 Dec 2026, README "Muse only: the upload version removed"): the locked short-link cards, Syncs waiting for a
// link's owner, link counts and credits, the scrambled one-free-card codes, gifts, guesses, Ask PsycheAI counts,
// payment references, promo-code uses and the daily free budget. The day totals (stats:) and rate limits (rl:) stay.
//
//   UPSTASH_REDIS_REST_URL=… UPSTASH_REDIS_REST_TOKEN=… node tools/forget-upload-records.mjs           count only
//   UPSTASH_REDIS_REST_URL=… UPSTASH_REDIS_REST_TOKEN=… node tools/forget-upload-records.mjs --delete  delete them
//
// Run it where those two are set (the psycheai service's Shell on Render). It prints counts by kind, never a key.
const URL_ = String(process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
const TOKEN = String(process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
const KINDS = ['link', 'syncbox', 'ref', 'refip', 'first', 'gift', 'grant', 'guess', 'ask', 'paybind', 'promo', 'budget'];
const remove = process.argv.includes('--delete');

if (!URL_ || !TOKEN) {
  console.error('Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (the site\'s own store) first.');
  process.exit(1);
}

async function redis(command) {
  const response = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(command) });
  const body = await response.json();
  if (!response.ok || body.error) throw new Error('store: ' + (body.error || response.status));
  return body.result;
}

let total = 0;
for (const kind of KINDS) {
  let cursor = '0';
  let count = 0;
  do {
    const [next, keys] = await redis(['SCAN', cursor, 'MATCH', 'psy:' + kind + ':*', 'COUNT', '500']);
    cursor = String(next);
    count += keys.length;
    if (remove && keys.length) await redis(['DEL', ...keys]);
  } while (cursor !== '0');
  total += count;
  console.log((kind + ':').padEnd(10) + count);
}
console.log((remove ? 'deleted ' : 'found ') + total + (remove ? '' : ' (run again with --delete to delete them)'));
