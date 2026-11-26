// Page views for JAPAN IN FIGURES. Each view returns the HTML for one hash route;
// every chart is drawn by charts.js from the data files, and every figure keeps its source line.

import { headlines, keyFacts } from './data-headlines.js';
import {
  populationTrend, ageStructure2024, ageingTrend, vitalEvents, fertilityTrend, populationOutlook, populationNotes,
} from './data-population.js';
import {
  gdpTrend, cpiTrend, sectorShares, trade2024, unemploymentTrend, labourFacts, economyNotes,
} from './data-economy.js';
import { prefectures, regions } from './data-prefectures.js';
import { lineChart, barChart, groupedBars, donutShares, chartColours } from './charts.js';

function statCards() {
  return `<div class="card-grid">${headlines
    .map(
      (h) => `<a class="stat-card" href="${h.route}"><span class="stat-label">${h.label}</span><span class="stat-value">${h.value}</span><span class="stat-detail">${h.detail}</span><span class="stat-source">${h.source}</span></a>`,
    )
    .join('')}</div>`;
}

function factTable(rows) {
  return `<table class="fact-table"><tbody>${rows
    .map((r) => `<tr><th>${r.label}</th><td><strong>${r.value}</strong><br><span class="muted">${r.source}</span></td></tr>`)
    .join('')}</tbody></table>`;
}

export function overviewView() {
  return `
  <section class="hero">
    <p class="kicker">National statistics of Japan — updated with the 2024 official releases</p>
    <h1>Japan, counted: 123.8 million people, ¥609.5 trillion of output, one rapidly ageing society.</h1>
    <p class="lede">Every headline figure below comes from an official Japanese source, named on the card.
    Follow any card to the full section: population, economy, work, and all 47 prefectures in a searchable table.</p>
  </section>
  ${statCards()}
  <section class="panel">
    <h2>Population since 1920 — the peak is behind us</h2>
    ${lineChart({ points: populationTrend, valueKey: 'millions', labelKey: 'year', unit: ' million', color: chartColours.ACCENT, min: 40, max: 140 })}
    <p class="caption">Millions of people. Census counts for 1920–2020 (the 2008 point is the intercensal estimate for the peak year); 2024 is the Statistics Bureau estimate for 1 October. Peak: 128.08 million in 2008.</p>
  </section>
  <section class="panel">
    <h2>The country in brief</h2>
    ${factTable(keyFacts)}
  </section>`;
}

export function populationView() {
  return `
  <section class="hero"><h1>Population &amp; demographics</h1>
  <p class="lede">Japan is the world\u2019s most aged large country: 29.3% of residents are 65 or over, children are 11.2%,
  and deaths now exceed births by more than 900,000 a year.</p></section>
  <section class="panel"><h2>Age structure, 1 October 2024</h2>
    ${barChart({ rows: ageStructure2024, valueKey: 'share', labelKey: 'group', unit: '%', color: chartColours.BLUE })}
    <p class="caption">Share of total population. The 75+ group (20.78 million) alone is larger than the under-15 group (13.83 million). Statistics Bureau, Population Estimates 2024.</p></section>
  <section class="panel"><h2>Share aged 65 and over, 1950–2024</h2>
    ${lineChart({ points: ageingTrend, valueKey: 'share', labelKey: 'year', unit: '%', color: chartColours.ACCENT, min: 0, max: 35 })}
    <p class="caption">The ageing rate has risen every census since 1950. IPSS projects 38.7% by 2070.</p></section>
  <section class="panel"><h2>Births and deaths (thousands per year)</h2>
    ${groupedBars({ rows: vitalEvents, series: [{ key: 'births', label: 'Births', color: chartColours.TEAL }, { key: 'deaths', label: 'Deaths', color: chartColours.ACCENT }] })}
    <p class="caption">The lines crossed in 2005 and have stayed crossed since 2007. In 2024: 686,061 births against 1,605,298 deaths. Counts cover Japanese nationals in Japan (MHLW Vital Statistics); the population totals elsewhere on this page include foreign residents, and net migration also moves the total, so the two do not reconcile directly.</p></section>
  <section class="panel"><h2>Living longer: life expectancy at birth, 2024</h2>
    ${factTable([
      { label: 'Men', value: '81.09 years', source: 'MHLW, Abridged Life Tables, 2024' },
      { label: 'Women', value: '87.13 years', source: 'MHLW, Abridged Life Tables, 2024 — among the highest in the world' },
    ])}
    <p class="caption">Long lives are the other half of the ageing story: a girl born in 2024 can expect to live about six years longer than a boy.</p></section>
  <section class="panel"><h2>Total fertility rate</h2>
    ${lineChart({ points: fertilityTrend, valueKey: 'rate', labelKey: 'year', unit: '', color: chartColours.GOLD, min: 0, max: 4.8 })}
    <p class="caption">Children per woman. Below the replacement level of about 2.1 since 1975; a record-low 1.15 in 2024 (MHLW).</p></section>
  <section class="panel"><h2>Where the population is heading</h2>
    ${factTable(populationOutlook.map((o) => ({ label: String(o.year), value: `${o.millions.toFixed(2)} million`, source: o.note })))}
    <ul class="notes">${populationNotes.map((n) => `<li>${n}</li>`).join('')}</ul></section>`;
}

export function economyView() {
  return `
  <section class="hero"><h1>Economy</h1>
  <p class="lede">Nominal GDP passed ¥600 trillion for the first time in 2024. Prices rose 2.7% — a second straight
  year of inflation above 2.5% after three decades of near-zero.</p></section>
  <section class="panel"><h2>Nominal GDP (¥ trillion)</h2>
    ${lineChart({ points: gdpTrend, valueKey: 'trillionYen', labelKey: 'year', unit: ' tn', color: chartColours.BLUE, min: 400, max: 660 })}
    <p class="caption">Cabinet Office, National Accounts. The series starts in 1991 at ¥473.5 trillion: output passed ¥500 trillion in the 1990s, fell back in the 2000s, and reached ¥600 trillion only in 2024.</p></section>
  <section class="panel"><h2>Consumer price inflation (% per year)</h2>
    ${lineChart({ points: cpiTrend, valueKey: 'change', labelKey: 'year', unit: '%', color: chartColours.ACCENT, min: -1, max: 4 })}
    <p class="caption">All-items CPI, annual average. Statistics Bureau. Food and energy drove the 2022–24 rise.</p></section>
  <section class="panel"><h2>What the economy is made of (share of value added, 2024)</h2>
    ${donutShares({ rows: sectorShares, valueKey: 'share', labelKey: 'sector' })}
    <p class="caption">World Bank national accounts, 2024. The three sectors sum to 99.3%; the ring's fourth slice is the published residual and statistical discrepancy (0.7%), shown so the shares stay honest. Manufacturing alone is about a fifth of output — high for a rich economy.</p></section>
  <section class="panel"><h2>Trade in 2024</h2>
    ${factTable(trade2024.map((t) => ({ label: t.label, value: t.value, source: t.detail })))}
    <ul class="notes">${economyNotes.map((n) => `<li>${n}</li>`).join('')}</ul></section>`;
}

export function labourView() {
  return `
  <section class="hero"><h1>Labour &amp; income</h1>
  <p class="lede">Unemployment is 2.5% and employers report 125 openings for every 100 job seekers — the constraint
  on Japan\u2019s economy is not jobs, it is people to fill them.</p></section>
  <section class="panel"><h2>Unemployment rate (%, annual average)</h2>
    ${lineChart({ points: unemploymentTrend, valueKey: 'rate', labelKey: 'year', unit: '%', color: chartColours.TEAL, min: 0, max: 3.4 })}
    <p class="caption">Statistics Bureau, Labour Force Survey. Even in the pandemic year 2020 the rate stayed below 3%.</p></section>
  <section class="panel"><h2>The labour market in numbers</h2>
    ${factTable(labourFacts)}
    <p class="caption">The minimum-wage gap between Tokyo (¥1,163) and the lowest prefecture, Akita (¥951), is ¥212 an hour. Average cash earnings (¥348,182 a month in 2024) include part-time workers and bonuses, so they sit well above what the minimum wage alone would pay.</p></section>`;
}

export function prefectureRows(rows) {
  return rows
    .map((p, i) => {
      const density = Math.round(p.population / p.area);
      return `<tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.region}</td><td class="num">${p.population.toLocaleString('en-US')}</td><td class="num">${p.area.toLocaleString('en-US')}</td><td class="num">${density.toLocaleString('en-US')}</td></tr>`;
    })
    .join('');
}

export function prefecturesView() {
  return `
  <section class="hero"><h1>All 47 prefectures</h1>
  <p class="lede">Population from the 2020 Census and land area from the Geospatial Information Authority.
  Tokyo holds 11% of the nation on 0.6% of its land; Hokkaido holds 22% of the land with 4% of the people.
  Search, filter by region, and sort by population, density, area or name.</p></section>
  <section class="panel">
    <h2>People vs land: the two Japans</h2>
    <div class="share-row"><span class="share-name">Tokyo — share of people</span><span class="share-track"><span class="share-fill pop" style="width:50%"></span></span><strong>11.1%</strong></div>
    <div class="share-row"><span class="share-name">Tokyo — share of land</span><span class="share-track"><span class="share-fill land" style="width:3%"></span></span><strong>0.6%</strong></div>
    <div class="share-row"><span class="share-name">Hokkaido — share of people</span><span class="share-track"><span class="share-fill pop" style="width:19%"></span></span><strong>4.1%</strong></div>
    <div class="share-row"><span class="share-name">Hokkaido — share of land</span><span class="share-track"><span class="share-fill land" style="width:100%"></span></span><strong>22.1%</strong></div>
    <p class="caption">Shares of the 2020 Census population (126,146,099) and of the national land area (377,975 km²). Roughly one person in nine lives in Tokyo; one square kilometre in five is Hokkaido. The table below is where the two meet, prefecture by prefecture.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input id="pref-search" type="search" placeholder="e.g. Okinawa"></label>
      <label>Region <select id="pref-region">${regions.map((r) => `<option>${r}</option>`).join('')}</select></label>
      <label>Sort by <select id="pref-sort">
        <option value="population">Population (largest first)</option>
        <option value="density">Density (highest first)</option>
        <option value="area">Area (largest first)</option>
        <option value="name">Name (A–Z)</option>
      </select></label>
    </div>
    <p id="pref-count" class="caption"></p>
    <div class="table-scroll"><table class="pref-table">
      <thead><tr><th>#</th><th>Prefecture</th><th>Region</th><th class="num">Population (2020)</th><th class="num">Area (km²)</th><th class="num">People / km²</th></tr></thead>
      <tbody id="pref-body">${prefectureRows([...prefectures].sort((a, b) => b.population - a.population))}</tbody>
    </table></div>
    <p class="caption">Smallest prefecture by population: Tottori, 553,407. Densest: Tokyo, about 6,403 people per km². Least dense: Hokkaido, about 63 per km².</p>
  </section>`;
}

export function sourcesView() {
  const sources = [
    ['Population Estimates (1 Oct 2024)', 'Statistics Bureau, Ministry of Internal Affairs and Communications', 'Total population 123,802,000; age groups; foreign residents; prefectural populations.'],
    ['Population Census 2020', 'Statistics Bureau', 'National count 126,146,099; households 55.83 million; all 47 prefectural populations used in the table.'],
    ['Vital Statistics 2024', 'Ministry of Health, Labour and Welfare', 'Births 686,061; deaths 1,605,298; marriages 485,063; total fertility rate 1.15 (Tokyo 0.96, Okinawa 1.54).'],
    ['Abridged Life Tables 2024', 'Ministry of Health, Labour and Welfare', 'Life expectancy at birth: men 81.09 years, women 87.13 years.'],
    ['Population Projections for Japan (2023)', 'National Institute of Population and Social Security Research', 'Medium-variant outlook: 104.69 million in 2050, about 87 million in 2070, 38.7% aged 65+ in 2070.'],
    ['National Accounts (SNA)', 'Cabinet Office', 'Nominal GDP ¥609.5 trillion and real growth for calendar 2024; historical GDP series.'],
    ['Consumer Price Index 2024', 'Statistics Bureau', 'All-items CPI +2.7% on 2023; annual series 2019–2024.'],
    ['Labour Force Survey 2024', 'Statistics Bureau', 'Labour force 69.57 million; unemployment rate 2.5% (annual average) and its 2019–2024 series.'],
    ['Employment Referrals 2024', 'Ministry of Health, Labour and Welfare', 'Job-openings-to-applicants ratio 1.25 (annual average).'],
    ['Minimum wages, October 2024', 'Ministry of Health, Labour and Welfare', 'National weighted average ¥1,055/hour; Tokyo ¥1,163; Akita ¥953.'],
    ['Trade Statistics 2024', 'Ministry of Finance / Japan Customs', 'Exports ¥107.1 trillion; imports ¥112.4 trillion; balance −¥5.3 trillion.'],
    ['National Land Area Survey', 'Geospatial Information Authority of Japan', 'Total land area 377,975 km² (1 Oct 2024 survey). The prefectural areas in the table are the 2020 survey values; they sum to the same 377,975 km² total.'],
    ['Monthly Labour Survey 2024', 'Ministry of Health, Labour and Welfare', 'Average monthly cash earnings ¥348,182 (+2.9% nominal, −0.2% real), establishments with 5+ employees.'],
    ['Average exchange rate 2024; shunto settlement 2024', 'Bank of Japan; Rengo (Japanese Trade Union Confederation)', 'Yen averaged ¥151.5 per US dollar in 2024. The 2024 spring wage settlement averaged above 5% including regular increments (Rengo final tally).'],
    ['Housing and Land Survey 2023', 'Statistics Bureau', '9.00 million vacant homes, a vacancy rate of 13.8% — both record highs.'],
    ['World Development Indicators 2024', 'World Bank', 'Sector shares of value added: services 71.4%, industry 26.8%, agriculture 1.1%.'],
  ];
  return `
  <section class="hero"><h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site comes from one of the official releases below — no estimates of our own,
  except densities and the employed-persons count, which are simple arithmetic on the published numbers and are labelled as derived.</p></section>
  <section class="panel">
    ${sources.map(([title, by, used]) => `<article class="source-item"><h3>${title}</h3><p class="muted">${by}</p><p>${used}</p></article>`).join('')}
    <p class="caption">This site is a snapshot compiled in November 2026: most annual indicators are reference year 2024, the latest
    full-year data published by then, and the prefecture table is the 2020 Census. Where a series mixes census counts
    and intercensal estimates, the chart caption says which is which. Yen figures are nominal (current prices) unless a caption says real.</p>
  </section>`;
}
