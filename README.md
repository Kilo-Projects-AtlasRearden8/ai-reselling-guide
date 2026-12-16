# AI Reselling Guide

A beginner manual for eBay and Amazon resellers who want to use AI to write listings, research prices, and draft buyer messages. Plain English, step by step, never condescending — like a friend would explain it.

No experience with AI required. No credit card required.

Published by Asdale Dynamics, LLC.

## Who this is for

You sell (or want to sell) on eBay and Amazon, and today you write listings by hand or guess at prices. You want clear, friendly help using AI to:

- Write listing titles and descriptions that sell
- Research real prices so you do not overprice or underprice
- Draft polite, professional messages to buyers
- Avoid common seller scams
- Run a printable checklist before every publish

This guide assumes nothing. If you have never opened an AI chat before, start with [Getting Started](docs/getting-started.md).

## What is inside

| Guide | What it covers |
|-------|----------------|
| [Getting Started](docs/getting-started.md) | Pick a free AI tool, start a chat, copy your first prompt |
| [Writing Listings](docs/writing-listings.md) | Titles, descriptions, item specifics, before/after example |
| [Researching Prices](docs/researching-prices.md) | Sold listings, condition adjustments, fee estimates |
| [Buyer Messages](docs/buyer-messages.md) | Thank-you notes, shipping delays, returns, boundaries |
| [Listing Checklist](docs/listing-checklist.md) | Printable checkbox checklist before every publish |
| [Scam Avoidance](docs/scam-avoidance.md) | Common scams, decision table, what to do |

Five docs, 3000+ words combined, plus a matching static HTML site you can open in any browser.

## Usage

Open the site in any browser. No build step, no install, no internet required after downloading.

```bash
# Open the guide home page in your default browser
open site/index.html

# Linux:
xdg-open site/index.html

# Windows:
start site/index.html
```

Click through the pages in the top navigation, or start with **Getting Started** if you are new to AI. Print the checklist:

```bash
open site/listing-checklist.html
```

Copy any prompt from a page into a free AI chat, fill in the bracketed facts about your item, and use the result in your eBay or Amazon listing.

### Example: your first prompt

```text
I am selling a used [brand and model] on [eBay / Amazon]. It is in [condition] condition. Here are the facts: [paste your facts]. Write a clear, search-friendly listing title under 80 characters.
```

## Files

- `idea.md` — quality-gate idea record (VERDICT: BUILD)
- `docs/` — markdown source of the manual (6 docs, 3000+ words combined)
- `site/` — static HTML site mirroring the manual (7 pages + stylesheet)
- `tests/test.js` — automated offline tests run with `npm test`
- `package.json` — `"test": "node --test tests/test.js"`, type: module
- `LICENSE` — MIT License
- `STATUS.md` — build summary, run instructions, verification results, known gaps

## Tests

Run the offline test suite:

```bash
npm test
```

All tests run offline with Node's built-in test runner. No dependencies to install.

## Credit

This manual is published by Asdale Dynamics, LLC (Dylan Asdale, Indiana, formed October 2026). Plain-English AI education for beginners. This guide is educational only and is not medical, legal, or tax advice.
