// Money and date formatting, one job: every number the site shows
// goes through here so dollars and dates always look the same.

export function fmtMoney(n) {
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function fmtMoneyWhole(n) {
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
}

export function fmtPct(n) {
  return `${Math.round(n * 100)}%`;
}

// '2026-11-02' -> 'Nov 2'
export function fmtDay(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [y, m, d] = date.split('-').map(Number);
  return `${months[m - 1]} ${d}`;
}

// '2026-11' -> 'November 2026'
export function fmtMonth(month) {
  const names = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const [y, m] = month.split('-').map(Number);
  return `${names[m - 1]} ${y}`;
}

// '2026-11' -> 'Nov'
export function fmtMonthShort(month) {
  return fmtMonth(month).slice(0, 3);
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
