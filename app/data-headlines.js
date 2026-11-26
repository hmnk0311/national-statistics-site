// Headline indicators for JAPAN IN FIGURES, each with its source and reference year.
// Every figure on the site traces back to one of the entries in this file or its siblings.

export const headlines = [
  {
    id: 'population',
    label: 'Total population',
    value: '123.80 million',
    detail: 'Down 550,000 (-0.44%) in one year; the 14th straight annual fall.',
    source: 'Statistics Bureau, Population Estimates, 1 Oct 2024',
    route: '#/population',
  },
  {
    id: 'gdp',
    label: 'Nominal GDP',
    value: '¥609.5 trillion',
    detail: 'First year above ¥600 trillion. As recently as 1991 nominal GDP was ¥473.5 trillion.',
    source: 'Cabinet Office, National Accounts, calendar 2024',
    route: '#/economy',
  },
  {
    id: 'ageing',
    label: 'Aged 65 and over',
    value: '29.3%',
    detail: '36.24 million people; the highest share ever recorded in Japan.',
    source: 'Statistics Bureau, Population Estimates, 1 Oct 2024',
    route: '#/population',
  },
  {
    id: 'births',
    label: 'Births in 2024',
    value: '686,061',
    detail: 'Below 700,000 for the first time since records began in 1899.',
    source: 'MHLW, Vital Statistics, 2024',
    route: '#/population',
  },
  {
    id: 'fertility',
    label: 'Total fertility rate',
    value: '1.15',
    detail: 'A record low, down from 1.20 in 2023 and 1.57 in 1989.',
    source: 'MHLW, Vital Statistics, 2024',
    route: '#/population',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    value: '2.5%',
    detail: 'Annual average. Labour force: 69.57 million people.',
    source: 'Statistics Bureau, Labour Force Survey, 2024 average',
    route: '#/labour',
  },
  {
    id: 'cpi',
    label: 'Consumer prices',
    value: '+2.7%',
    detail: 'All-items CPI, calendar 2024 average against 2023.',
    source: 'Statistics Bureau, Consumer Price Index, 2024',
    route: '#/economy',
  },
  {
    id: 'life',
    label: 'Life expectancy',
    value: '81.1 / 87.1 yrs',
    detail: 'Men 81.09 years, women 87.13 years at birth.',
    source: 'MHLW, Abridged Life Tables, 2024',
    route: '#/population',
  },
];

export const keyFacts = [
  { label: 'Land area', value: '377,975 km²', source: 'Geospatial Information Authority, 1 Oct 2024' },
  { label: 'Population density', value: '328 people / km²', source: 'Derived: 2024 population over 2024 land area' },
  { label: 'Capital', value: 'Tokyo — 14.18 million', source: 'Statistics Bureau, Population Estimates, 1 Oct 2024 (Tokyo Metropolis)' },
  { label: 'Prefectures', value: '47', source: '1 metropolis (to), 1 circuit (do), 2 urban prefectures (fu), 43 prefectures (ken)' },
  { label: 'Households', value: '55.83 million', source: 'Statistics Bureau, Population Census, 2020' },
  { label: 'Single-person households', value: '38.1% of all households', source: 'Statistics Bureau, Population Census, 2020' },
  { label: 'Vacant homes', value: '9.00 million (13.8%)', source: 'Statistics Bureau, Housing and Land Survey, 2023' },
  { label: 'Foreign residents in the count', value: '3.51 million', source: 'Statistics Bureau, Population Estimates, 1 Oct 2024' },
];
