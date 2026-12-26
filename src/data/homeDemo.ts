// Fictional and local-only homepage preview. No network, account data or persistence.
export const SAMPLE_EXPENSE = 450;
export const SAMPLE_BUDGET = 20000;
export const SAMPLE_CATEGORIES = [
  { name: 'Food & groceries', amount: 3870, color: '#103e30' },
  { name: 'Travel', amount: 1860, color: '#6a9c70' },
  { name: 'Bills', amount: 2400, color: '#b8df91' },
  { name: 'Other', amount: 3920, color: '#dce4dc' },
] as const;
export function sampleOverview(added: boolean) {
  const categories = SAMPLE_CATEGORIES.map((item, index) => ({
    ...item, amount: item.amount + (index === 0 && added ? SAMPLE_EXPENSE : 0),
  }));
  const total = categories.reduce((sum, item) => sum + item.amount, 0);
  let start = 0;
  const chart = categories.map(item => {
    const end = start + item.amount / total * 100;
    const stop = item.color + ' ' + start + '% ' + end + '%';
    start = end;
    return stop;
  }).join(', ');
  return { categories, total, remaining: SAMPLE_BUDGET - total, percent: total / SAMPLE_BUDGET * 100, chart };
}
