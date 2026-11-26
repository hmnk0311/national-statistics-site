// Population series for JAPAN IN FIGURES.
// Sources: Statistics Bureau Population Census (to 2020) and Population Estimates (2024);
// MHLW Vital Statistics for births, deaths and fertility; IPSS 2023 projections for the outlook.

export const populationTrend = [
  { year: 1920, millions: 55.96 },
  { year: 1945, millions: 72.00 },
  { year: 1970, millions: 104.67 },
  { year: 1980, millions: 117.06 },
  { year: 1990, millions: 123.61 },
  { year: 2000, millions: 126.93 },
  { year: 2008, millions: 128.08 },
  { year: 2010, millions: 128.06 },
  { year: 2015, millions: 127.09 },
  { year: 2020, millions: 126.15 },
  { year: 2024, millions: 123.80 },
];

export const ageStructure2024 = [
  { group: '0–14 years', millions: 13.83, share: 11.2 },
  { group: '15–64 years', millions: 73.73, share: 59.6 },
  { group: '65–74 years', millions: 15.47, share: 12.5 },
  { group: '75 years and over', millions: 20.78, share: 16.8 },
];

export const ageingTrend = [
  { year: 1950, share: 4.9 },
  { year: 1970, share: 7.1 },
  { year: 1990, share: 12.0 },
  { year: 2000, share: 17.3 },
  { year: 2010, share: 23.0 },
  { year: 2020, share: 28.6 },
  { year: 2024, share: 29.3 },
];

export const vitalEvents = [
  { year: 1973, births: 2092, deaths: 709 },
  { year: 1990, births: 1222, deaths: 820 },
  { year: 2000, births: 1191, deaths: 962 },
  { year: 2010, births: 1071, deaths: 1198 },
  { year: 2020, births: 841, deaths: 1373 },
  { year: 2023, births: 727, deaths: 1576 },
  { year: 2024, births: 686, deaths: 1605 },
];

export const fertilityTrend = [
  { year: 1949, rate: 4.32 },
  { year: 1960, rate: 2.00 },
  { year: 1975, rate: 1.91 },
  { year: 1989, rate: 1.57 },
  { year: 2005, rate: 1.26 },
  { year: 2015, rate: 1.45 },
  { year: 2020, rate: 1.33 },
  { year: 2023, rate: 1.20 },
  { year: 2024, rate: 1.15 },
];

export const populationOutlook = [
  { year: 2020, millions: 126.15, note: 'Census count' },
  { year: 2024, millions: 123.80, note: 'Latest estimate' },
  { year: 2050, millions: 104.69, note: 'IPSS 2023 projection, medium variant' },
  { year: 2070, millions: 87.00, note: 'IPSS 2023 projection, medium variant; 38.7% aged 65+' },
];

export const populationNotes = [
  'Japan\u2019s population peaked in 2008 at 128.08 million and has fallen every year since 2011.',
  'Deaths first outnumbered births in 2005 and have done so every year since 2007; in 2024 the natural decrease was 919,237 people, the largest ever recorded.',
  'Marriages rose slightly in 2024 to 485,063 couples (+2.2%), even as births fell 5.7%.',
  'Tokyo\u2019s fertility rate was the lowest of any prefecture in 2024 at 0.96; Okinawa\u2019s was the highest at 1.54.',
  'One in ten residents is now aged 80 or over, and people aged 75+ outnumber children under 15 by about 7 million.',
];
