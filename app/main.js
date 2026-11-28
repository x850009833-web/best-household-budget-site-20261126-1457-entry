// Boot and routing for Hearth & Ledger. One page, hash routes:
// #/ dashboard, #/transactions, #/budgets, #/goals, #/reports.
// The month picker in the header switches the month every view shows.
import { store } from './data.js';
import { fmtMonth } from './format.js';
import { renderDashboard } from './view-dashboard.js';
import { renderTransactions, bindTransactions } from './view-transactions.js';
import { renderBudgets, bindBudgets } from './view-budgets.js';
import { renderGoals, bindGoals } from './view-goals.js';
import { renderReports } from './view-reports.js';

const MONTHS = ['2026-09', '2026-10', '2026-11'];
let currentMonth = '2026-11';

const view = document.getElementById('view');
const monthSelect = document.getElementById('month-select');
const monthLabel = document.getElementById('month-label');

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  return { path, query: new URLSearchParams(qs || '') };
}

function setActiveNav(path) {
  document.querySelectorAll('.nav a').forEach((a) => {
    const target = a.getAttribute('href');
    const on = target === `#${path}` || (path === '/' && target === '#/');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function rerender() {
  const { path, query } = parseHash();
  let html = '';
  let bind = null;
  if (path === '/' || path === '') {
    html = renderDashboard(currentMonth);
  } else if (path === '/transactions') {
    html = renderTransactions(currentMonth, query);
    bind = () => bindTransactions(currentMonth, rerender);
  } else if (path === '/budgets') {
    html = renderBudgets(currentMonth);
    bind = () => bindBudgets(rerender);
  } else if (path === '/goals') {
    html = renderGoals();
    bind = () => bindGoals(rerender);
  } else if (path === '/reports') {
    html = renderReports(currentMonth);
  } else {
    html = renderDashboard(currentMonth);
  }
  view.innerHTML = html;
  setActiveNav(path === '' ? '/' : path);
  monthLabel.textContent = fmtMonth(currentMonth);
  document.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleBill(btn.getAttribute('data-bill'));
      rerender();
    });
  });
  if (bind) bind();
  window.scrollTo(0, 0);
}

monthSelect.addEventListener('change', () => {
  currentMonth = monthSelect.value;
  rerender();
});

document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Reset everything back to the original November figures? Your edits will be lost.')) {
    store.reset();
    rerender();
  }
});

window.addEventListener('hashchange', rerender);
rerender();
