// Hearth & Ledger — the household's own figures.
// Every number on the site comes from this file. Amounts are signed:
// negative is money out, positive is money in. The store keeps the
// household's edits in localStorage and falls back to this seed.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  members: 'Maya & Jordan Rivera, Leo (7) and Biscuit the dog',
  home: 'Maple Street, Springfield',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'groceries', label: 'Groceries', color: '#1f6f4a' },
  { id: 'housing', label: 'Housing', color: '#7a5c3e' },
  { id: 'utilities', label: 'Utilities', color: '#4a7a8c' },
  { id: 'transport', label: 'Transport', color: '#b7791f' },
  { id: 'dining', label: 'Dining Out', color: '#c96f3f' },
  { id: 'entertainment', label: 'Entertainment', color: '#8e6fb8' },
  { id: 'health', label: 'Health', color: '#3d8b7a' },
  { id: 'kids', label: 'Kids & School', color: '#d9a441' },
  { id: 'pets', label: 'Pets', color: '#a85b7b' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#5b7fa6' },
  { id: 'clothing', label: 'Clothing', color: '#7d8c5c' },
  { id: 'home', label: 'Home & Garden', color: '#96684a' },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#888888' };

// Monthly plan for November 2026: what the household meant to spend.
export const BUDGETS_NOV = {
  groceries: 950, housing: 2150, utilities: 420, transport: 420, dining: 350,
  entertainment: 180, health: 250, kids: 1750, pets: 120, subscriptions: 95,
  clothing: 150, home: 200,
};

// [date, merchant, category, amount, note]
const NOV = [
  ['2026-11-01', 'Maple Grove Mortgage', 'housing', -2150, 'Monthly mortgage'],
  ['2026-11-01', 'Planet Fitness', 'health', -45, 'Monthly membership'],
  ['2026-11-01', 'Whole Foods Market', 'groceries', -142.6, 'Weekly shop'],
  ['2026-11-02', 'Maya Rivera — Salary', 'income', 3850, 'School district payroll'],
  ['2026-11-02', 'Shell', 'transport', -48.2, 'Fuel'],
  ['2026-11-03', 'Jordan Rivera — Salary', 'income', 4620, 'Hospital payroll'],
  ['2026-11-03', 'Little Acorns Daycare', 'kids', -725, 'First half of November'],
  ['2026-11-03', 'Green Leaf Grocers', 'groceries', -86.4, 'Weekly shop'],
  ['2026-11-04', 'City Power & Light', 'utilities', -142, 'October electricity'],
  ['2026-11-05', 'Netflix', 'subscriptions', -15.49, 'Monthly plan'],
  ['2026-11-05', 'Uber', 'transport', -22.4, 'Ride to the dentist'],
  ['2026-11-06', 'Corner Bakery Cafe', 'dining', -34.75, 'Lunch with Maya'],
  ['2026-11-06', 'Riverside Elementary', 'kids', -45, 'Field trip fee'],
  ['2026-11-07', "Trader Joe's", 'groceries', -118.3, 'Weekly shop'],
  ['2026-11-08', 'AMC Theatres', 'entertainment', -42, 'Family movie night'],
  ['2026-11-09', 'CVS Pharmacy', 'health', -28.9, 'Prescriptions'],
  ['2026-11-09', 'iCloud', 'subscriptions', -2.99, 'Storage plan'],
  ['2026-11-10', 'Shell', 'transport', -52.1, 'Fuel'],
  ['2026-11-11', 'Whole Foods Market', 'groceries', -164.8, 'Weekly shop'],
  ['2026-11-12', 'Bright Smiles Dentist', 'health', -120, 'Leo check-up'],
  ['2026-11-12', 'City Water Department', 'utilities', -68.4, 'Water and sewer'],
  ['2026-11-13', 'PetCo', 'pets', -56.75, 'Dog food and treats'],
  ['2026-11-14', 'H&M', 'clothing', -74.2, 'Winter coat for Leo'],
  ['2026-11-14', 'Return — Winter Jacket', 'income', 86, 'Refund, wrong size'],
  ['2026-11-15', 'Northstar Internet', 'utilities', -79, 'Broadband'],
  ['2026-11-15', 'Chipotle', 'dining', -28.6, 'Takeout'],
  ['2026-11-16', 'Whole Foods Market', 'groceries', -98.55, 'Weekly shop'],
  ['2026-11-17', 'Little Acorns Daycare', 'kids', -725, 'Second half of November'],
  ['2026-11-17', 'Metro Transit', 'transport', -96, 'Monthly bus passes'],
  ['2026-11-18', "Kids' Corner Toys", 'kids', -64.9, 'Birthday gift for a friend'],
  ['2026-11-19', 'Spotify', 'subscriptions', -11.99, 'Family plan'],
  ['2026-11-20', 'Olive Garden', 'dining', -62.4, 'Friday dinner out'],
  ['2026-11-21', "Trader Joe's", 'groceries', -132.75, 'Weekly shop'],
  ['2026-11-21', 'Home Depot', 'home', -63.2, 'Faucet repair parts'],
  ['2026-11-22', 'Regal Cinema', 'entertainment', -38.5, 'Saturday matinee'],
  ['2026-11-23', 'Target', 'home', -84.3, 'Storage bins and bulbs'],
  ['2026-11-24', 'Shell', 'transport', -46.8, 'Fuel'],
  ['2026-11-24', "McDonald's", 'dining', -24.3, 'Quick lunch'],
  ['2026-11-25', 'Mobile Plus', 'utilities', -112, 'Two phone lines'],
  ['2026-11-25', 'Whole Foods Market', 'groceries', -121.45, 'Thanksgiving shop'],
  ['2026-11-26', 'School Lunch Program', 'kids', -85, 'December lunches'],
  ['2026-11-26', 'Starbucks', 'dining', -18.4, 'Coffee run'],
  ['2026-11-27', 'Costco', 'groceries', -188.6, 'Bulk pantry stock-up'],
  ['2026-11-27', 'Amazon', 'home', -47.9, 'Kitchen towels and soap'],
];

const OCT = [
  ['2026-10-01', 'Maple Grove Mortgage', 'housing', -2150, 'Monthly mortgage'],
  ['2026-10-02', 'Maya Rivera — Salary', 'income', 3850, 'School district payroll'],
  ['2026-10-02', 'Whole Foods Market', 'groceries', -138.2, 'Weekly shop'],
  ['2026-10-03', 'Jordan Rivera — Salary', 'income', 4620, 'Hospital payroll'],
  ['2026-10-03', 'Little Acorns Daycare', 'kids', -725, 'First half of October'],
  ['2026-10-05', 'City Power & Light', 'utilities', -128.5, 'September electricity'],
  ['2026-10-06', "Trader Joe's", 'groceries', -104.6, 'Weekly shop'],
  ['2026-10-08', 'Shell', 'transport', -51.3, 'Fuel'],
  ['2026-10-10', 'Olive Garden', 'dining', -58.2, 'Dinner out'],
  ['2026-10-12', 'CVS Pharmacy', 'health', -34.75, 'Prescriptions'],
  ['2026-10-13', 'Whole Foods Market', 'groceries', -152.9, 'Weekly shop'],
  ['2026-10-14', 'Netflix', 'subscriptions', -15.49, 'Monthly plan'],
  ['2026-10-15', 'Northstar Internet', 'utilities', -79, 'Broadband'],
  ['2026-10-16', 'Little Acorns Daycare', 'kids', -725, 'Second half of October'],
  ['2026-10-17', 'AMC Theatres', 'entertainment', -36, 'Movie night'],
  ['2026-10-18', 'PetCo', 'pets', -48.2, 'Dog food'],
  ['2026-10-20', "Trader Joe's", 'groceries', -121.4, 'Weekly shop'],
  ['2026-10-21', 'Chipotle', 'dining', -31.8, 'Takeout'],
  ['2026-10-23', 'Target', 'home', -72.6, 'Household goods'],
  ['2026-10-24', 'Shell', 'transport', -44.9, 'Fuel'],
  ['2026-10-25', 'Mobile Plus', 'utilities', -112, 'Two phone lines'],
  ['2026-10-27', 'Whole Foods Market', 'groceries', -118.75, 'Weekly shop'],
  ['2026-10-28', 'Spotify', 'subscriptions', -11.99, 'Family plan'],
  ['2026-10-29', 'School Lunch Program', 'kids', -85, 'November lunches'],
];

const SEP = [
  ['2026-09-01', 'Maple Grove Mortgage', 'housing', -2150, 'Monthly mortgage'],
  ['2026-09-02', 'Maya Rivera — Salary', 'income', 3850, 'School district payroll'],
  ['2026-09-02', 'Whole Foods Market', 'groceries', -129.4, 'Weekly shop'],
  ['2026-09-03', 'Jordan Rivera — Salary', 'income', 4620, 'Hospital payroll'],
  ['2026-09-03', 'Little Acorns Daycare', 'kids', -725, 'First half of September'],
  ['2026-09-05', 'City Power & Light', 'utilities', -141.2, 'August electricity'],
  ['2026-09-07', "Trader Joe's", 'groceries', -98.3, 'Weekly shop'],
  ['2026-09-09', 'Shell', 'transport', -49.6, 'Fuel'],
  ['2026-09-11', 'Riverside Elementary', 'kids', -120, 'School supplies'],
  ['2026-09-12', 'Whole Foods Market', 'groceries', -144.7, 'Weekly shop'],
  ['2026-09-14', 'Netflix', 'subscriptions', -15.49, 'Monthly plan'],
  ['2026-09-15', 'Northstar Internet', 'utilities', -79, 'Broadband'],
  ['2026-09-16', 'Little Acorns Daycare', 'kids', -725, 'Second half of September'],
  ['2026-09-18', 'Olive Garden', 'dining', -54.9, 'Dinner out'],
  ['2026-09-19', "Trader Joe's", 'groceries', -112.8, 'Weekly shop'],
  ['2026-09-21', 'Chipotle', 'dining', -27.4, 'Takeout'],
  ['2026-09-23', 'Target', 'home', -66.2, 'Household goods'],
  ['2026-09-24', 'Shell', 'transport', -47.5, 'Fuel'],
  ['2026-09-25', 'Mobile Plus', 'utilities', -112, 'Two phone lines'],
  ['2026-09-26', 'Whole Foods Market', 'groceries', -108.9, 'Weekly shop'],
  ['2026-09-28', 'Spotify', 'subscriptions', -11.99, 'Family plan'],
  ['2026-09-29', 'School Lunch Program', 'kids', -85, 'October lunches'],
];

// Earlier months, for the six-month trend in Reports (income, spent).
export const HISTORY = [
  { month: '2026-06', income: 8470, spent: 6102 },
  { month: '2026-07', income: 8470, spent: 6455 },
  { month: '2026-08', income: 8620, spent: 6890 },
  { month: '2026-09', income: 8470, spent: 5988 },
  { month: '2026-10', income: 8470, spent: 6215 },
];

export const GOALS_SEED = [
  { id: 'g1', name: 'Emergency fund', target: 12000, saved: 8400, note: 'Six months of essentials, kept in a high-yield savings account.' },
  { id: 'g2', name: 'Family holiday — Oregon coast', target: 3500, saved: 1950, note: 'A week at the coast next summer, cabin and fuel included.' },
  { id: 'g3', name: 'New living-room sofa', target: 1800, saved: 1120, note: 'The old one has survived two kids and one dog. Time.' },
  { id: 'g4', name: "Leo's college fund", target: 25000, saved: 6300, note: 'Automatic $200 a month, plus birthday money from grandma.' },
];

export const BILLS_SEED = [
  { id: 'b1', name: 'Maple Grove Mortgage', amount: 2150, due: '2026-11-01', status: 'paid' },
  { id: 'b2', name: 'City Power & Light', amount: 142, due: '2026-11-04', status: 'paid' },
  { id: 'b3', name: 'Northstar Internet', amount: 79, due: '2026-11-15', status: 'paid' },
  { id: 'b4', name: 'City Water Department', amount: 68.4, due: '2026-11-12', status: 'paid' },
  { id: 'b5', name: 'Mobile Plus', amount: 112, due: '2026-11-25', status: 'paid' },
  { id: 'b6', name: 'SafeGuard Car Insurance', amount: 186, due: '2026-11-28', status: 'due' },
  { id: 'b7', name: 'Netflix', amount: 15.49, due: '2026-11-29', status: 'due' },
  { id: 'b8', name: 'Planet Fitness', amount: 45, due: '2026-12-01', status: 'upcoming' },
];

const STORAGE_KEY = 'hearth-ledger-v1';

function seedState() {
  const transactions = [];
  let n = 0;
  for (const [date, merchant, category, amount, note] of [...SEP, ...OCT, ...NOV]) {
    transactions.push({ id: `t${++n}`, date, merchant, category, amount, note });
  }
  return {
    transactions,
    budgets: { ...BUDGETS_NOV },
    goals: GOALS_SEED.map((g) => ({ ...g })),
    bills: BILLS_SEED.map((b) => ({ ...b })),
  };
}

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStored(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the site keeps working in memory.
  }
}

// The one store the whole site reads and writes.
export const store = {
  state: readStored() || seedState(),

  save() {
    writeStored(this.state);
  },

  reset() {
    this.state = seedState();
    this.save();
  },

  monthOf(date) {
    return date.slice(0, 7);
  },

  transactionsFor(month) {
    return this.state.transactions
      .filter((t) => this.monthOf(t.date) === month)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  },

  monthTotals(month) {
    let income = 0;
    let spent = 0;
    for (const t of this.state.transactions) {
      if (this.monthOf(t.date) !== month) continue;
      if (t.amount >= 0) income += t.amount;
      else spent += -t.amount;
    }
    return { income, spent, saved: income - spent };
  },

  spentByCategory(month) {
    const out = {};
    for (const t of this.state.transactions) {
      if (this.monthOf(t.date) !== month || t.amount >= 0) continue;
      out[t.category] = (out[t.category] || 0) + -t.amount;
    }
    return out;
  },

  addTransaction({ date, merchant, category, amount, note }) {
    const id = `t${Date.now()}`;
    this.state.transactions.push({ id, date, merchant, category, amount, note: note || '' });
    this.save();
    return id;
  },

  deleteTransaction(id) {
    this.state.transactions = this.state.transactions.filter((t) => t.id !== id);
    this.save();
  },

  setBudget(category, amount) {
    this.state.budgets[category] = amount;
    this.save();
  },

  addToGoal(id, amount) {
    const goal = this.state.goals.find((g) => g.id === id);
    if (goal) {
      goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
      this.save();
    }
  },

  addGoal({ name, target, saved, note }) {
    const id = `g${Date.now()}`;
    this.state.goals.push({ id, name, target, saved: saved || 0, note: note || '' });
    this.save();
    return id;
  },

  toggleBill(id) {
    const bill = this.state.bills.find((b) => b.id === id);
    if (bill) {
      bill.status = bill.status === 'paid' ? 'due' : 'paid';
      this.save();
    }
  },
};
