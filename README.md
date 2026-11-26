# Japan in Figures — 123.80 million people, ¥609.5 trillion GDP, 29.3% aged 65+, all 47 prefectures searchable

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hmnk0311/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hmnk0311/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Japan, built as plain static files that run offline in a desktop or phone browser — no build step, no network requests, no JavaScript libraries.

## What a visitor gets

- **Overview** — eight headline cards (population 123.80 million, nominal GDP ¥609.5 trillion, ageing rate 29.3%, births 686,061, fertility 1.15, unemployment 2.5%, CPI +2.7%, life expectancy 81.1/87.1 years), each with its detail, source and year, plus a population chart back to 1920 and a country-in-brief table (land area, households, vacant homes, foreign residents).
- **Population & demographics** — age structure, the ageing rate from 1950 to 2024, births vs deaths, the fertility rate from 1949, and the official outlook to 2070 (about 87 million people, 38.7% aged 65+).
- **Economy** — nominal GDP 1991–2024, CPI inflation, sector shares as a donut, and 2024 trade (exports ¥107.1 trillion, imports ¥112.4 trillion).
- **Labour & income** — unemployment trend, labour force 69.57 million, job-openings ratio 1.25, and minimum wages (national ¥1,055/hour; Tokyo ¥1,163; Akita ¥953).
- **All 47 prefectures** — a working table with live search, region filter and four sort orders; population (2020 Census), land area (GSI) and computed density for every prefecture.
- **Sources & methods** — all 16 official releases behind the figures, with exactly what each one was used for.

Every chart is hand-drawn SVG generated from the data files, so the first load stays tiny. Every figure names its source and reference year on the page where it appears.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static file server. To produce the hand-in (`/output/app`, `/output/screenshots`, `/output/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the hand-in program (Node 22, standard library only)
- `serve.ts` — a tiny local static server for development
- `app/index.html` — the single page shell and navigation
- `app/main.js` — hash router and the prefecture table controls
- `app/views.js` — one view function per section
- `app/charts.js` — the SVG chart builders (line, bar, grouped bar, donut)
- `app/data-headlines.js`, `app/data-population.js`, `app/data-economy.js`, `app/data-prefectures.js` — every figure, with its source
- `app/style.css` — the site's own vermilion-and-ink editorial style
- `screenshots/` — four renders of the running site (desktop overview, population, prefectures, phone overview)
- `vendor/makefun-frontend.ts` — the make.fun dossier library, unchanged from the kit

## License

MIT — see `LICENSE`.
