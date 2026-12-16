# STATUS

## What was built

AI Reselling Guide — a beginner manual for eBay and Amazon resellers who want to use AI to write listings, research prices, and draft buyer messages. Published by Asdale Dynamics, LLC.

Contents:
- `idea.md` — quality-gate idea record (VERDICT: BUILD)
- `docs/` — six markdown manual docs (3000+ words combined):
  - `getting-started.md` — pick a free AI tool, start a chat, copy your first prompt, keep personal info private
  - `writing-listings.md` — titles, descriptions, item specifics, before/after example, common mistakes
  - `researching-prices.md` — sold-listings research on eBay and Amazon, condition adjustments, fee estimation, auction vs fixed price, revisit after two weeks
  - `buyer-messages.md` — thank-you, question, shipping-delay, return, and boundary templates with copy-paste prompts
  - `listing-checklist.md` — printable checkbox listing checklist (photos, title, description, price, publish, after sale)
  - `scam-avoidance.md` — common seller scams, decision table, response steps, FAQ
- `site/` — static HTML site mirroring the manual (7 pages + `style.css`), all local links working, print-friendly, Getting Started added to navigation
- `tests/test.js` — 10 automated offline tests run with `npm test` (Node built-in `node:test`, no dependencies)
- `package.json` — `"test": "node --test tests/test.js"`, type: module
- `README.md` — overview, who-this-is-for table, Usage section with copy-paste commands, file map, credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `STATUS.md` — this file

Style: clear, warm, plain-English, step by step, never condescending. Local-first — no API keys, no build step, no internet required after download. No secrets, API keys, or personal data in any file. No `.github/workflows`. No stubs, TODOs, or placeholder content.

## How to run it

Open the site in any browser (no build step, no internet required):

```bash
open site/index.html
# Linux:
xdg-open site/index.html
# Windows:
start site/index.html
```

Start with **Getting Started** if you are new to AI. Print the checklist:

```bash
open site/listing-checklist.html
```

Run the tests:
```bash
npm test
```

## Verification results

- `npm test`: 10 tests, 10 pass, 0 fail (docs exist, 3000+ words across docs, site pages exist for every doc, no stub/TODO/placeholder content, HTML structure valid, all local links resolve, README Usage section with copy-paste commands, README credits Asdale Dynamics, LLC, LICENSE has exact MIT copyright line, docs and site credit Asdale Dynamics, LLC)
- All HTML pages open with working local navigation links
- Print styles active for the checklist page

## Known gaps

- Manual word count in tests is a whitespace-token count of stripped markdown; fenced code blocks are excluded from the count
- No live eBay/Amazon integration (intentional: local-first, no API keys)
- Single maintainer scope; no contribution guidelines beyond this README
- HTML pages are hand-written static files, not generated from the markdown docs (content duplicated by design for simplicity)
