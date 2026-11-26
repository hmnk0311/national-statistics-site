// Router and interactive controls for JAPAN IN FIGURES.
// Hash routes keep every section reachable by a link and shareable, with no server rewrites.

import { overviewView, populationView, economyView, labourView, prefecturesView, prefectureRows, sourcesView } from './views.js';
import { prefectures } from './data-prefectures.js';

const routes = {
  '/': overviewView,
  '/population': populationView,
  '/economy': economyView,
  '/labour': labourView,
  '/prefectures': prefecturesView,
  '/sources': sourcesView,
};

const app = document.getElementById('app');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return routes[hash] ? hash : '/';
}

const pageTitles = {
  '/': 'Japan in Figures — population, economy, labour and all 47 prefectures',
  '/population': 'Population & demographics — Japan in Figures',
  '/economy': 'Economy — Japan in Figures',
  '/labour': 'Labour & income — Japan in Figures',
  '/prefectures': 'All 47 prefectures — Japan in Figures',
  '/sources': 'Sources & methods — Japan in Figures',
};

function render() {
  const path = currentPath();
  app.innerHTML = routes[path]();
  document.title = pageTitles[path];
  document.querySelectorAll('.nav-link').forEach((link) => {
    const isCurrent = link.getAttribute('href') === `#${path}`;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (path === '/prefectures') wirePrefectureControls();
}

function filteredPrefectures() {
  const query = document.getElementById('pref-search').value.trim().toLowerCase();
  const region = document.getElementById('pref-region').value;
  const sort = document.getElementById('pref-sort').value;
  let rows = prefectures.filter(
    (p) => (region === 'All regions' || p.region === region) && p.name.toLowerCase().includes(query),
  );
  const by = {
    population: (a, b) => b.population - a.population,
    area: (a, b) => b.area - a.area,
    density: (a, b) => b.population / b.area - a.population / a.area,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  rows = [...rows].sort(by[sort]);
  return rows;
}

function refreshPrefectureTable() {
  const rows = filteredPrefectures();
  document.getElementById('pref-body').innerHTML =
    prefectureRows(rows) || '<tr><td colspan="6">No prefecture matches that search.</td></tr>';
  const total = rows.reduce((sum, p) => sum + p.population, 0);
  document.getElementById('pref-count').textContent =
    `${rows.length} of 47 prefectures shown — combined population ${total.toLocaleString('en-US')} (2020 Census).`;
}

function wirePrefectureControls() {
  ['pref-search', 'pref-region', 'pref-sort'].forEach((id) => {
    document.getElementById(id).addEventListener('input', refreshPrefectureTable);
  });
  refreshPrefectureTable();
}

window.addEventListener('hashchange', render);
render();
