# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

PsycheAI's website, psycheai.io. Every Psyche is made in **Meta Muse** by the PsycheAI skill, which lives in the psycheai-app repo (app.psycheai.io). This site is:
- static pages in `docs/`: the front page, the FAQ, the search guides, the Muse pages (`muse*.html`) and the policies;
- the addresses Muse and the products use, passed on to app.psycheai.io: the install link (`/skill`, `/muse`), Psyche Party (`/party`, `/party-skill`, `/quiz/character/*`), Psyche Pair (`/pair`), `/sync`, and redirects for Psyche Together and the sample report (`/muse-sample`).

It reads nothing of anyone's. The only thing it stores is the old day totals (`lib/stats.js`). The upload version (files loaded in the browser, a paid report, Ask PsycheAI, short links) was removed on 16 Dec 2026: README "Muse only: the upload version removed". Most of README.md above that entry is that version's design log.

## Commands

```bash
npm install                # Playwright, for the browser suite only; the server has no dependencies
npm start                  # http://localhost:3000
npm test                   # tools/selftest.mjs: the server against a stand-in for app.psycheai.io, and every page
npm run test:ui            # tools/uitest.mjs: the front page on a laptop and a phone, and every page, in Chromium
node tools/seo-pages.mjs   # regenerate the search pages, the FAQ, sitemap.xml and llms.txt (npm test fails while stale)
node tools/forget-upload-records.mjs [--delete]   # the upload version's old Upstash records (needs the store's variables)
npm run promo              # rebuild the promo videos (needs promo/.cache: Python venv, voice and ASR models)
```

- **The suites have no test filter.** Both are single scripts of sequential `check(label, ok, detail)` calls: `npm run test:ui 2>&1 | grep -E "✗|passed|failed"`.
- **Screenshots:** `node tools/uitest.mjs --shots` writes them to `tools/screenshots/`.
- **Ports:** the selftest starts the server on 4211, the UI suite on 4173.
- **Playwright:** Chromium is preinstalled. Do not run `playwright install`.
- **Run both suites after any change.**

There is no build step, bundler or linter. `docs/` is served as-is.

## Architecture

**Server (`server.js` + `lib/`).** Plain `node:http`, no framework, no dependencies.
- **Static files:** `serveStatic` serves `docs/` through `lib/staticfiles.js` (Brotli/gzip, ETags and 304s, and each page's own `src`/`href` rewritten to `x.js?v=<content hash>`, cached for a year). A page is served at its address without `.html`; a guide with a `.md` twin sends it to a reader that asks for Markdown. Unknown page addresses get `docs/404.html`.
- **Old addresses:** `MOVED_PAGES` (the upload version's pages), `RETIRED_PAGES` (retired characters) and `/c/<id>` redirect; `/api/*` other than `status` and `stats` answers 410.
- **Passed on:** `museInstall` (`/skill`, `/muse`; a person's browser gets `docs/muse.html` at `/skill`) and `partyProxy` (`PARTY_PROXIED`), with `PSYCHE_EDGE_SECRET` and the caller's address (`rateLimit.clientKey`). Only `/pair` passes a cookie (`pp_pair`) and may ask for geolocation. `PSYCHE_APP_ORIGIN` points them elsewhere (the tests use a stand-in).
- **Security headers:** `applySecurityHeaders`. The CSP is `'self'` only, so no inline scripts or `style` attributes in any page (CSSOM writes from a script are fine).
- **`/api/status`:** `{ ready, build: { version } }` only; a selftest pins it.
- **Kept lib:** `staticfiles`, `stats` and `store` (Upstash when `UPSTASH_REDIS_REST_*` is set), `ratelimit` (the stats route), `indexnow`, `version`.

**Client (`docs/`).** No framework. Pages are static HTML sharing `styles.css`; the front page has `front.js` (the deck of sample cards, pictures in `docs/media/cards/`) and `copybutton.js` (also on `muse.html`).

**Generated pages.** `tools/seo-pages.mjs` writes the guides, the FAQ (from `tools/seo/faq.html`), the character and MBTI pages, sitemap.xml and llms.txt, from `tools/seo/`. The character art and `copy.js` it uses live in `tools/seo/`. Edit there, then run it.

## Conventions that matter here

- **README.md is the design log.** Record why each behaviour exists in a new or existing section with every behaviour change.
- **No upload.** No page asks anyone to download or load their data; PsycheAI is made in Meta Muse. The selftest scans for it.
- **No therapy claims:** PsycheAI is coaching and insight, never therapy, treatment or diagnosis, because several US states restrict AI therapy. Disclaimers are fine. A selftest scans every page for clinical claim phrases.
- **Privacy wording:** user-facing privacy claims must stay literally true; the selftest checks the privacy page against what the server does.
- **Branch:** Render auto-deploys from the long-lived branch `claude/instagram-personality-compatibility-oqhpa3`. Pushing deploys.

## Muse

The PsycheAI skill and its guides live in psycheai-app (`skill/guide.json`), and Muse runs a safety check on every file it reads. Follow psycheai-app's CLAUDE.md, "Muse safety check: never trip it", for anything this site passes on to Muse (the install answer comes from the app as it is).
