// Budgets: one card per category with what was planned, what was
// spent and what is left. Every plan can be edited in place.
import { store, CATEGORIES } from './data.js';
import { fmtMoney, fmtMoneyWhole, fmtMonth } from './format.js';

export function renderBudgets(month) {
  const byCat = store.spentByCategory(month);
  const rows = CATEGORIES.map((c) => {
    const plan = store.state.budgets[c.id] || 0;
    const used = byCat[c.id] || 0;
    return { ...c, plan, used, left: plan - used, pct: plan > 0 ? used / plan : 0 };
  });
  const planned = rows.reduce((a, r) => a + r.plan, 0);
  const spent = rows.reduce((a, r) => a + r.used, 0);
  const over = rows.filter((r) => r.pct > 1);

  return `
  <section class="page-head">
    <div>
      <h1>Budgets</h1>
      <p class="lede">${fmtMonth(month)} — ${fmtMoneyWhole(planned)} planned, ${fmtMoneyWhole(spent)} spent so far.${over.length ? ` ${over.length} categor${over.length > 1 ? 'ies are' : 'y is'} over plan.` : ' Every category is inside its plan.'}</p>
    </div>
  </section>

  <section class="cards" aria-label="Budget totals">
    <article class="stat"><span class="stat-label">Total planned</span><strong class="stat-value">${fmtMoney(planned)}</strong><span class="stat-note">across ${rows.length} categories</span></article>
    <article class="stat"><span class="stat-label">Total spent</span><strong class="stat-value">${fmtMoney(spent)}</strong><span class="stat-note">${Math.round((spent / planned) * 100)}% of the plan</span></article>
    <article class="stat"><span class="stat-label">Left to spend</span><strong class="stat-value ${planned - spent < 0 ? 'bad' : 'good'}">${fmtMoney(planned - spent)}</strong><span class="stat-note">${planned - spent < 0 ? 'Over plan overall' : 'before the month ends'}</span></article>
  </section>

  <section class="budget-grid">
    ${rows.map((r) => `
      <article class="panel budget-card ${r.pct > 1 ? 'is-over' : ''}">
        <div class="budget-card-head">
          <span class="dot big" style="background:${r.color}"></span>
          <h2>${r.label}</h2>
          ${r.pct > 1 ? '<span class="flag">Over plan</span>' : r.pct > 0.85 ? '<span class="flag warn">Nearly there</span>' : ''}
        </div>
        <p class="budget-numbers"><strong>${fmtMoney(r.used)}</strong> of ${fmtMoney(r.plan)}</p>
        <div class="bar tall"><span class="${r.pct > 1 ? 'over' : ''}" style="width:${Math.min(100, r.pct * 100)}%"></span></div>
        <p class="budget-left ${r.left < 0 ? 'bad' : ''}">${r.left < 0 ? `${fmtMoney(-r.left)} over` : `${fmtMoney(r.left)} left`} · ${Math.round(r.pct * 100)}% used</p>
        <form class="budget-edit" data-cat="${r.id}">
          <label>Monthly plan $<input type="number" name="plan" min="0" step="5" value="${r.plan}" aria-label="Monthly plan for ${r.label}"></label>
          <button class="btn small" type="submit">Save</button>
        </form>
      </article>`).join('')}
  </section>

  <section class="panel tip">
    <h2>How the Riveras set a plan</h2>
    <p>Start with the fixed bills — mortgage, daycare, utilities — then give every flexible dollar a job before the month begins. Groceries get one number for the whole month, not one per shop, and whatever is left at the end of the month moves straight to the emergency fund. If a category goes over, the site says so here instead of hiding it: move money from a category with room, or change the plan and own it.</p>
  </section>`;
}

export function bindBudgets(rerender) {
  document.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.max(0, Math.round(Number(new FormData(form).get('plan')) || 0));
      store.setBudget(form.getAttribute('data-cat'), amount);
      rerender();
    });
  });
}
