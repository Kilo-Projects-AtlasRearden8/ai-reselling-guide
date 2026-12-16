# AI Reselling Guide

A beginner manual for eBay and Amazon resellers who want to use AI to write listings, research prices, and draft buyer messages. Plain English, step by step, never condescending. No experience with AI required.

Published by Asdale Dynamics, LLC.

## What is inside

- Writing listings: titles, descriptions, item specifics, and copy-paste AI prompts
- Researching prices: finding sold listings, adjusting for condition, and estimating fees
- Buyer messages: thank-you notes, shipping delays, returns, and polite boundaries
- Listing checklist: a printable checklist to run before every publish
- Scam avoidance: common seller scams and what to do about them

## Usage

Open the static HTML site in any browser. No build step, no install, no internet required after downloading.

```bash
# 1. Open the guide home page in your default browser
open site/index.html

# On Linux:
xdg-open site/index.html

# On Windows:
start site/index.html
```

Then click through the pages in the top navigation, or print `site/listing-checklist.html` for the printable listing checklist.

Copy a prompt from any page into a free AI tool, paste your item facts in the brackets, and use the result in your eBay or Amazon listing.

## Files

- `docs/` - markdown source of the manual (5 docs, 3000+ words combined)
- `site/` - static HTML site mirroring the manual (6 pages + stylesheet)
- `tests/test.js` - automated offline tests run with `npm test`
- `LICENSE` - MIT License

## Tests

Run the offline test suite:

```bash
npm test
```

## Credit

This manual is published by Asdale Dynamics, LLC (Dylan Asdale, Indiana, formed October 2026). Plain-English AI education for beginners. This guide is educational only and is not medical, legal, or tax advice.
