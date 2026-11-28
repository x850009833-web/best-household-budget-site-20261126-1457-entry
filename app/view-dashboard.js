// Dashboard: the month at a glance — totals, the spending donut,
// budget snapshot, upcoming bills and the latest transactions.
import { store, CATEGORIES, categoryById, HISTORY } from './data.js';
import { fmtMoney, fmtMoneyWhole, fmtDay, fmtMonth } from './format.js';
import { donutChart, cashFlowBars } from './charts.js';

export function renderDashboard(month) {
  const { income, spent, saved } = store.monthTotals(month);
  const planned = Object.values(store.state.budgets).reduce((a, b) => a + b, 0);
  const byCat = store.spentByCategory(month);
  const segments = CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const topSegments = segments.slice(0, 7);
  const other = segments.slice(7).reduce((a, s) => a + s.value, 0);
  if (other > 0) topSegments.push({ label: 'Other', value: other, color: '#b9ac96' });

  const budgetRows = CATEGORIES.map((c) => {
    const plan = store.state.budgets[c.id] || 0;
    const used = byCat[c.id] || 0;
    return { ...c, plan, used, pct: plan > 0 ? used / plan : 0 };
  })
    .filter((r) => r.plan > 0)
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 5);

  const bills = store.state.bills.filter((b) => b.status !== 'paid').slice(0, 4);
  const recent = store.transactionsFor(month).slice(0, 6);

  const history = [...HISTORY, { month, income, spent }];
  const bars = history.slice(-6).map((h) => ({
    label: fmtMonth(h.month).slice(0, 3),
    income: h.income,
    spent: h.spent,
  }));

  const pace = planned > 0 ? Math.round((spent / planned) * 100) : 0;
  const left = planned - spent;

  return `
  <section class="page-head">
    <div>
      <h1>Good evening, Rivera household</h1>
      <p class="lede">Here is ${fmtMonth(month)} so far — what came in, what went out, and what is left for the rest of the month.</p>
    </div>
    <a class="btn primary" href="#/transactions">+ Add an expense</a>
  </section>

  <section class="cards" aria-label="Month totals">
    <article class="stat"><span class="stat-label">Income</span><strong class="stat-value good">${fmtMoney(income)}</strong><span class="stat-note">2 paychecks + $86 refund</span></article>
    <article class="stat"><span class="stat-label">Spent</span><strong class="stat-value">${fmtMoney(spent)}</strong><span class="stat-note">${pace}% of the ${fmtMoneyWhole(planned)} plan</span></article>
    <article class="stat"><span class="stat-label">Saved</span><strong class="stat-value good">${fmtMoney(saved)}</strong><span class="stat-note">${Math.round((saved / income) * 100)}% savings rate</span></article>
    <article class="stat"><span class="stat-label">Left in the plan</span><strong class="stat-value ${left < 0 ? 'bad' : ''}">${fmtMoney(left)}</strong><span class="stat-note">${left < 0 ? 'Over plan — see Budgets' : 'to spend before December'}</span></article>
  </section>

  <div class="grid-two">
    <section class="panel">
      <h2>Where the money went</h2>
      <div class="donut-wrap">
        ${donutChart(topSegments, spent)}
        <ul class="legend">
          ${topSegments.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<strong>${fmtMoneyWhole(s.value)}</strong></li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="panel">
      <h2>Budgets to watch</h2>
      <ul class="budget-mini">
        ${budgetRows.map((r) => `
          <li>
            <div class="budget-mini-head"><span>${r.label}</span><span>${fmtMoneyWhole(r.used)} of ${fmtMoneyWhole(r.plan)}</span></div>
            <div class="bar"><span class="${r.pct > 1 ? 'over' : ''}" style="width:${Math.min(100, r.pct * 100)}%"></span></div>
            <span class="budget-mini-note ${r.pct > 1 ? 'bad' : ''}">${r.pct > 1 ? `${fmtMoney(r.used - r.plan)} over plan` : `${fmtMoney(r.plan - r.used)} left`}</span>
          </li>`).join('')}
      </ul>
      <a class="link-more" href="#/budgets">See all budgets →</a>
    </section>
  </div>

  <div class="grid-two">
    <section class="panel">
      <h2>Cash flow — last 6 months</h2>
      ${cashFlowBars(bars)}
      <p class="chart-key"><span class="key"><span class="dot" style="background:#1f6f4a"></span>Income</span><span class="key"><span class="dot" style="background:#c96f3f"></span>Spending</span></p>
      <p class="insight">November is tracking to be the household's best saving month since August — spending is down while both paychecks landed on time.</p>
    </section>

    <section class="panel">
      <h2>Bills coming up</h2>
      <ul class="bills">
        ${bills.map((b) => `
          <li>
            <div><strong>${b.name}</strong><span class="muted">due ${fmtDay(b.due)}</span></div>
            <div class="bill-right"><strong>${fmtMoney(b.amount)}</strong>
            <button class="btn small" data-bill="${b.id}">${b.status === 'due' ? 'Mark paid' : 'Mark paid'}</button></div>
          </li>`).join('')}
      </ul>
      <h2 class="sub">Latest spending</h2>
      <ul class="tx-mini">
        ${recent.map((t) => `
          <li><span class="dot" style="background:${categoryById(t.category).color}"></span>
          <span class="tx-name">${t.merchant}</span><span class="muted">${fmtDay(t.date)}</span>
          <strong class="${t.amount < 0 ? '' : 'good'}">${fmtMoney(t.amount)}</strong></li>`).join('')}
      </ul>
      <a class="link-more" href="#/transactions">See all transactions →</a>
    </section>
  </div>`;
}
