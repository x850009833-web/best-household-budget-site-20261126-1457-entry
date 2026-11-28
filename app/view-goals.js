// Goals: the things the household is saving for, with progress,
// quick top-ups and a form to start a new one.
import { store } from './data.js';
import { fmtMoney, fmtMoneyWhole, escapeHtml } from './format.js';

export function renderGoals() {
  const goals = store.state.goals;
  const saved = goals.reduce((a, g) => a + g.saved, 0);
  const target = goals.reduce((a, g) => a + g.target, 0);

  return `
  <section class="page-head">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">${fmtMoney(saved)} saved toward ${fmtMoney(target)} across ${goals.length} goals — ${Math.round((saved / target) * 100)}% of the way there.</p>
    </div>
  </section>

  <section class="goal-grid">
    ${goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return `
      <article class="panel goal-card">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="goal-numbers"><strong>${fmtMoney(g.saved)}</strong> of ${fmtMoney(g.target)}</p>
        <div class="bar tall"><span style="width:${pct}%"></span></div>
        <p class="goal-left">${pct}% there · ${fmtMoney(g.target - g.saved)} to go</p>
        <p class="muted">${escapeHtml(g.note)}</p>
        <div class="goal-actions">
          <button class="btn small" data-goal="${g.id}" data-amount="50">+ $50</button>
          <button class="btn small" data-goal="${g.id}" data-amount="100">+ $100</button>
          <button class="btn small" data-goal="${g.id}" data-amount="250">+ $250</button>
        </div>
      </article>`;
    }).join('')}
  </section>

  <section class="panel">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label>What are you saving for?<input type="text" name="name" placeholder="e.g. New washing machine" maxlength="60" required></label>
      <label>Target ($)<input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
      <label>Already saved ($)<input type="number" name="saved" min="0" step="1" placeholder="0"></label>
      <label class="wide">Note<input type="text" name="note" placeholder="Why this matters" maxlength="140"></label>
      <div class="wide"><button class="btn primary" type="submit">Create goal</button>
      <span class="muted">A goal with no target date still counts — the bar is what matters.</span></div>
    </form>
  </section>`;
}

export function bindGoals(rerender) {
  document.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.addToGoal(btn.getAttribute('data-goal'), Number(btn.getAttribute('data-amount')));
      rerender();
    });
  });
  const form = document.getElementById('add-goal');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      store.addGoal({
        name: String(data.get('name')).trim(),
        target: Math.max(1, Math.round(Number(data.get('target')) || 0)),
        saved: Math.max(0, Math.round(Number(data.get('saved')) || 0)),
        note: String(data.get('note') || '').trim(),
      });
      rerender();
    });
  }
}
