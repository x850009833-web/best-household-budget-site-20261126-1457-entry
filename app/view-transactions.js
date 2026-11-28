// Transactions: every dollar in and out, with search, filters,
// an add form and delete. The list is the household's ledger.
import { store, CATEGORIES, categoryById } from './data.js';
import { fmtMoney, fmtDay, fmtMonth, escapeHtml } from './format.js';

export function renderTransactions(month, query) {
  const q = (query.get('q') || '').trim().toLowerCase();
  const cat = query.get('cat') || 'all';
  const kind = query.get('kind') || 'all';
  let list = store.transactionsFor(month);
  if (q) list = list.filter((t) => `${t.merchant} ${t.note}`.toLowerCase().includes(q));
  if (cat !== 'all') list = list.filter((t) => t.category === cat);
  if (kind === 'out') list = list.filter((t) => t.amount < 0);
  if (kind === 'in') list = list.filter((t) => t.amount >= 0);
  const out = list.filter((t) => t.amount < 0).reduce((a, t) => a + -t.amount, 0);
  const inn = list.filter((t) => t.amount >= 0).reduce((a, t) => a + t.amount, 0);

  return `
  <section class="page-head">
    <div>
      <h1>Transactions</h1>
      <p class="lede">${fmtMonth(month)} — ${list.length} entries, ${fmtMoney(inn)} in and ${fmtMoney(out)} out.</p>
    </div>
  </section>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date<input type="date" name="date" value="2026-11-28" required></label>
      <label>Merchant or description<input type="text" name="merchant" placeholder="e.g. Whole Foods Market" maxlength="80" required></label>
      <label>Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount ($)<input type="number" name="amount" step="0.01" min="0.01" placeholder="0.00" required></label>
      <label>Type
        <select name="direction">
          <option value="out">Money out</option>
          <option value="in">Money in</option>
        </select>
      </label>
      <label class="wide">Note (optional)<input type="text" name="note" placeholder="e.g. Weekly shop" maxlength="120"></label>
      <div class="wide"><button class="btn primary" type="submit">Add to the ledger</button>
      <span class="muted" id="add-tx-msg"></span></div>
    </form>
  </section>

  <section class="panel">
    <form id="tx-filter" class="filters">
      <input type="search" name="q" placeholder="Search merchant or note…" value="${escapeHtml(query.get('q') || '')}" aria-label="Search transactions">
      <select name="cat" aria-label="Filter by category">
        <option value="all">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        <option value="income" ${cat === 'income' ? 'selected' : ''}>Income</option>
      </select>
      <select name="kind" aria-label="Filter by direction">
        <option value="all" ${kind === 'all' ? 'selected' : ''}>In and out</option>
        <option value="out" ${kind === 'out' ? 'selected' : ''}>Money out</option>
        <option value="in" ${kind === 'in' ? 'selected' : ''}>Money in</option>
      </select>
      <button class="btn" type="submit">Filter</button>
    </form>

    <table class="tx-table">
      <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${list.length === 0
          ? `<tr><td colspan="6" class="empty">No transactions match. Try clearing the search or picking another month.</td></tr>`
          : list.map((t) => `
          <tr>
            <td class="nowrap">${fmtDay(t.date)}</td>
            <td>${escapeHtml(t.merchant)}</td>
            <td><span class="dot" style="background:${categoryById(t.category).color}"></span> ${categoryById(t.category).label}</td>
            <td class="muted">${escapeHtml(t.note || '—')}</td>
            <td class="num ${t.amount < 0 ? '' : 'good'}">${fmtMoney(t.amount)}</td>
            <td><button class="btn small danger" data-del="${t.id}" aria-label="Delete ${escapeHtml(t.merchant)}">Delete</button></td>
          </tr>`).join('')}
      </tbody>
      <tfoot><tr><td colspan="4">Showing ${list.length} transactions</td><td class="num">${fmtMoney(inn - out)}</td><td></td></tr></tfoot>
    </table>
  </section>`;
}

// Wire the forms on this page after it renders.
export function bindTransactions(month, rerender) {
  const add = document.getElementById('add-tx');
  if (add) {
    add.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(add);
      const amount = Math.round(Number(data.get('amount')) * 100) / 100;
      if (!amount || amount <= 0) return;
      const signed = data.get('direction') === 'in' ? amount : -amount;
      store.addTransaction({
        date: String(data.get('date')),
        merchant: String(data.get('merchant')).trim(),
        category: String(data.get('category')),
        amount: signed,
        note: String(data.get('note') || '').trim(),
      });
      const msg = document.getElementById('add-tx-msg');
      if (msg) msg.textContent = 'Added — the totals above are already updated.';
      add.reset();
      rerender();
    });
  }
  const filter = document.getElementById('tx-filter');
  if (filter) {
    filter.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(filter);
      const params = new URLSearchParams();
      if (data.get('q')) params.set('q', String(data.get('q')));
      if (data.get('cat') && data.get('cat') !== 'all') params.set('cat', String(data.get('cat')));
      if (data.get('kind') && data.get('kind') !== 'all') params.set('kind', String(data.get('kind')));
      const hash = `#/transactions${params.toString() ? `?${params}` : ''}`;
      location.hash = hash;
    });
  }
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteTransaction(btn.getAttribute('data-del'));
      rerender();
    });
  });
}
