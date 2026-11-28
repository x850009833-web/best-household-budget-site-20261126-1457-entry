// Reports: the six-month picture — income against spending, the
// category table with changes, top merchants and plain-language insights.
import { store, CATEGORIES, HISTORY, categoryById } from './data.js';
import { fmtMoney, fmtMoneyWhole, fmtMonthShort, fmtMonth } from './format.js';
import { cashFlowBars } from './charts.js';

function monthTotalsAll(month) {
  const t = store.monthTotals(month);
  return t;
}

export function renderReports(month) {
  const current = monthTotalsAll(month);
  const history = [...HISTORY, { month, income: current.income, spent: current.spent }];
  const bars = history.slice(-6).map((h) => ({
    label: fmtMonthShort(h.month),
    income: h.income,
    spent: h.spent,
  }));

  const prevMonth = month === '2026-11' ? '2026-10' : month === '2026-10' ? '2026-09' : null;
  const now = store.spentByCategory(month);
  const prev = prevMonth ? store.spentByCategory(prevMonth) : {};
  const rows = CATEGORIES.map((c) => {
    const used = now[c.id] || 0;
    const before = prev[c.id] || 0;
    const change = before > 0 ? (used - before) / before : null;
    return { ...c, used, before, change };
  }).sort((a, b) => b.used - a.used);

  const merchants = {};
  for (const t of store.state.transactions) {
    if (t.amount >= 0 || store.monthOf(t.date) !== month) continue;
    merchants[t.merchant] = (merchants[t.merchant] || 0) + -t.amount;
  }
  const topMerchants = Object.entries(merchants)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const savingsRate = current.income > 0 ? (current.saved / current.income) * 100 : 0;
  const biggest = rows[0];
  const over = rows.filter((r) => (store.state.budgets[r.id] || 0) > 0 && r.used > (store.state.budgets[r.id] || 0));
  const insights = [
    `${biggest.label} is the biggest spend at ${fmtMoney(biggest.used)} — ${Math.round((biggest.used / current.spent) * 100)}% of everything the household spent.`,
    over.length
      ? `${over.map((r) => r.label).join(' and ')} ${over.length > 1 ? 'are' : 'is'} over plan this month; the rest of the categories still have room.`
      : 'No category is over its plan this month.',
    `The household saved ${fmtMoney(current.saved)} in ${fmtMonth(month)} — a ${Math.round(savingsRate)}% savings rate, up from ${fmtMoney(HISTORY[HISTORY.length - 1].income - HISTORY[HISTORY.length - 1].spent)} saved in ${fmtMonth(HISTORY[HISTORY.length - 1].month)}.`,
    `Groceries at Whole Foods Market and Trader Joe's together come to ${fmtMoney((merchants['Whole Foods Market'] || 0) + (merchants["Trader Joe's"] || 0))} — one weekly shop, same two stores, is the simplest place to trim.`,
  ];

  return `
  <section class="page-head">
    <div>
      <h1>Reports</h1>
      <p class="lede">${fmtMonth(month)} in context — six months of income against spending, every category, and what the numbers are saying.</p>
    </div>
  </section>

  <section class="panel">
    <h2>Income vs spending — last 6 months</h2>
    ${cashFlowBars(bars)}
    <p class="chart-key"><span class="key"><span class="dot" style="background:#1f6f4a"></span>Income</span><span class="key"><span class="dot" style="background:#c96f3f"></span>Spending</span></p>
  </section>

  <div class="grid-two">
    <section class="panel">
      <h2>By category — ${fmtMonth(month)}</h2>
      <table class="report-table">
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th class="num">vs last month</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td><span class="dot" style="background:${r.color}"></span> ${r.label}</td>
              <td class="num">${fmtMoney(r.used)}</td>
              <td class="num">${Math.round((r.used / current.spent) * 100)}%</td>
              <td class="num ${r.change === null ? 'muted' : r.change > 0.1 ? 'bad' : r.change < -0.1 ? 'good' : ''}">${r.change === null ? '—' : `${r.change > 0 ? '+' : ''}${Math.round(r.change * 100)}%`}</td>
            </tr>`).join('')}
        </tbody>
        <tfoot><tr><td>Total spending</td><td class="num">${fmtMoney(current.spent)}</td><td class="num">100%</td><td></td></tr></tfoot>
      </table>
    </section>

    <section class="panel">
      <h2>Top merchants</h2>
      <ol class="top-list">
        ${topMerchants.map(([name, amount]) => `<li><span>${name}</span><strong>${fmtMoney(amount)}</strong></li>`).join('')}
      </ol>
      <h2 class="sub">What the numbers say</h2>
      <ul class="insights">
        ${insights.map((s) => `<li>${s}</li>`).join('')}
      </ul>
    </section>
  </div>`;
}
