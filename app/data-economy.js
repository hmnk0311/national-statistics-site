// Economy and labour series for JAPAN IN FIGURES.
// Sources: Cabinet Office National Accounts; Statistics Bureau CPI and Labour Force Survey;
// Ministry of Finance trade statistics; MHLW minimum wage decisions; World Bank sector shares.

export const gdpTrend = [
  { year: 1991, trillionYen: 473.5 },
  { year: 2000, trillionYen: 543.8 },
  { year: 2010, trillionYen: 505.5 },
  { year: 2015, trillionYen: 538.0 },
  { year: 2019, trillionYen: 556.8 },
  { year: 2020, trillionYen: 539.6 },
  { year: 2021, trillionYen: 553.1 },
  { year: 2022, trillionYen: 560.5 },
  { year: 2023, trillionYen: 591.4 },
  { year: 2024, trillionYen: 609.5 },
];

export const cpiTrend = [
  { year: 2019, change: 0.5 },
  { year: 2020, change: 0.0 },
  { year: 2021, change: -0.2 },
  { year: 2022, change: 2.5 },
  { year: 2023, change: 3.2 },
  { year: 2024, change: 2.7 },
];

export const sectorShares = [
  { sector: 'Services', share: 71.4 },
  { sector: 'Industry (incl. manufacturing & construction)', share: 26.8 },
  { sector: 'Agriculture, forestry & fisheries', share: 1.1 },
  { sector: 'Residual & statistical discrepancy', share: 0.7 },
];

export const trade2024 = [
  { label: 'Exports', value: '¥107.1 trillion', detail: '+6.2% on 2023; a record high in yen terms.' },
  { label: 'Imports', value: '¥112.4 trillion', detail: '+1.8% on 2023, held up by energy prices and the weak yen.' },
  { label: 'Trade balance', value: '−¥5.3 trillion', detail: 'Fourth straight annual deficit (Ministry of Finance, customs basis).' },
  { label: 'Largest export market', value: 'United States', detail: 'Ahead of China; motor vehicles are the single biggest export category.' },
];

export const unemploymentTrend = [
  { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2021, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

export const labourFacts = [
  { label: 'Labour force', value: '69.57 million', source: 'Labour Force Survey, 2024 average' },
  { label: 'Employed persons', value: '67.81 million', source: 'Labour Force Survey, 2024 average (derived from labour force and unemployment)' },
  { label: 'Unemployed persons', value: '1.76 million', source: 'Labour Force Survey, 2024 average' },
  { label: 'Job-openings-to-applicants ratio', value: '1.25', source: 'MHLW, Employment Referrals, 2024 average — 125 openings per 100 seekers' },
  { label: 'National minimum wage', value: '¥1,055 / hour', source: 'MHLW, weighted national average, from October 2024 (up ¥51)' },
  { label: 'Highest prefectural minimum wage', value: '¥1,163 / hour (Tokyo)', source: 'MHLW, from October 2024' },
  { label: 'Lowest prefectural minimum wage', value: '¥951 / hour (Akita)', source: 'MHLW, from October 2024' },
  { label: 'Average monthly cash earnings', value: '¥348,182', source: 'MHLW, Monthly Labour Survey, 2024 average — nominal pay +2.9% on 2023, real pay −0.2%' },
  { label: 'Women in the labour force', value: '31.65 million', source: 'Labour Force Survey, 2024 average' },
];

export const economyNotes = [
  'Real GDP was almost flat in 2024 while nominal GDP rose 3.1% — most of the headline growth was prices, not volume.',
  'The yen averaged ¥151.5 to the dollar in 2024 (Bank of Japan), which flatters export values and pushes up import costs.',
  'Spring wage talks (shunto) settled at an average rise above 5% in 2024 — including regular increments, the first above-5% settlement in 33 years (Rengo final tally) — yet real wages still fell over the year as inflation ran ahead.',
];
