# FridayFinds — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Albertard/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Albertard/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday 2026: **19 real deals**, each price-checked on
27 November 2026 at Amazon or Best Buy, with an honest verdict on whether it is actually
a deal (NEW LOW / STRONG DEAL, with the evidence on the card).

## What it does

- **Search** by product, store, or category — try “airpods”, “tv”, “apple”.
- **Filter** by category (Audio, Computing, TVs & Streaming, Wearables, Phones & Accessories,
  Home & Kitchen), store (Amazon / Best Buy), minimum discount (20–50%), and a “new lows only” toggle.
- **Sort** by biggest discount %, biggest saving in dollars, lowest/highest price, or name.
- **Deal cards** show the product, store, sale price, usual price, discount %, dollars saved,
  a verdict badge with the evidence behind it, the price source, and the check date — plus a
  direct link to the store product page.
- **Detail view** (`#/deal/<id>`) lays out one deal's full price breakdown and evidence.
- **Summary stats**: deal count, total savings, record-low count, average discount.
- **Methodology section** explains exactly when and where each price was read, and flags where
  a store quotes a “comparable value” instead of a past selling price.
- **Hash routing** — every filter state and detail view is a shareable URL (e.g.
  `#/?q=airpods`, `#/?cat=tvs&min=40`, `#/deal/sony-xm5`).
- **Responsive**: desktop grid and a single-column phone layout.

## Deals in this entry (19)

Best Buy (6): Sony WH-1000XM5 $169.99 (was $398 comp. value), HP OmniBook 5 OLED $449.99
(was $799.99), TCL 65" S4CF TV $229.99 (was $469.99 comp. value), Samsung Galaxy S26 FE
$499.99 (was $699.99), Insignia 40" Fire TV $84.98 (was $149.99 comp. value), Hisense 98"
QD5 TV $1,299.99 (was $2,299.99 comp. value).

Amazon (13): Apple AirPods Pro 3 $149 (was $249), Apple AirTag 2 $18 (was $29),
Apple MacBook Air M5 $1,049 (was $1,299), Apple Watch Series 12 $299 (was $399),
Apple Watch SE 3 $179 (was $249), Philips Sonicare 4100 $29.99 (was $49.99),
Anker Nano 45W $25.99 (was $39.99), Fire TV Stick 4K Plus $29.99 (was $69.99),
Kindle Colorsoft $169.99 (was $289.99 comp. value), Breville Smart Oven Air Fryer Pro
$300 (was $399.95), Samsung 65" M80H TV $497.99 (was $697.99), Logitech MX Master 3S
$76 (was $99.99), Reolink 2K Video Doorbell $119.99 (was $149.99).

Total savings across all 19 deals: about **$3,162**. Seven deals are record lows.

## How prices were checked

Every price was read on **27 November 2026** from the store's own product page, or from a
deals publication that names the store and the price it read there (CNN Underscored, DealNews,
MacObserver, DealsSpy, Target listing, or Best Buy's own Black Friday release). The site
states the source and check date on every card and in the methodology section. No price,
product, store, or link is listed that no store or source showed during checking.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

## Build the submission dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`,
unchanged from the kit).

## Layout

- `app/index.html` — page structure
- `app/style.css` — original dark theme
- `app/deals.js` — the 19 verified deals (data only)
- `app/render.js` — stats, cards, and detail rendering
- `app/main.js` — search, filters, sorting, hash routing
- `main.ts` — dossier builder
- `serve.ts` — local static server
- `screenshots/` — screenshots of the site running (see `shots.json`)
- `vendor/makefun-frontend.ts` — kit library, unchanged

## License

MIT — see [LICENSE](LICENSE).
