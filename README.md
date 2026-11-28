# Budget Finder — Black Friday Deal Finder

![Black Friday](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v3b/reward.svg)

Pick a budget. See the best verified Black Friday deals you can actually buy.

## What it is

A budget-first Black Friday deal finder — not a list. The hero is a budget
picker: **$100 / $250 / $500 / $1000**. Pick one and every deal is ranked by
**savings per dollar** (how much you save for each dollar you spend), so the
best value floats to the top. Add deals to your basket and the running
**you spend / you save** totals update live, including how much budget you
have left.

Below that, **Build a setup under $X**: three ready-made bundles assembled
only from the verified deals on this page — a work-from-home setup
($563.98, saves $445), a gaming setup ($602.99, saves $151.97) and a kitchen
upgrade ($479.94, saves $510.04) — with combined price and combined saving
computed live from the deal data.

**32 deals, 8 categories, 5 stores** (Amazon, Best Buy, Walmart, Target,
Kohl's). Every deal shows the product, store, store link, sale price, usual
price, discount, the time its price was checked, the source it was read
from, and a verdict — **NEW LOW / STRONG DEAL / ROUTINE / INFLATED** — with
one line of evidence for why. Search, category, store and minimum-discount
filters plus five sorts all work. Phone layout under 640px.

## Deals — checked 28 Nov 2026

All 32 prices were checked on **28 Nov 2026, 06:30 UTC** against the deal
sources named on each card (The Shortcut, CNN Underscored, PC Guide,
TechSpot, TradingView/Benzinga, Hunt4Freebies, Tom's Guide, Good
Housekeeping, Bee Bulletin). Highlights: AirPods Pro 3 at $149 (lowest ever
tracked), the 98-inch Hisense QD5 at $799.99 (68% off), Dyson V9 at $269.95
(55% off), Samsung 9100 PRO 2TB at $349.99 (about half list). If a price
could not be verified, the deal is not on this page.

## How to run

No build step, no network loads — plain static files:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a browser.

To produce the submission bundle:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` via the vendored `vendor/makefun-frontend.ts`.

## Referral

Built for the make.fun bounty
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
Referral code: `ye9vf8mj`.
