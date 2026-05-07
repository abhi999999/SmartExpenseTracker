import { categoryLabels } from './categorizeExpense.js';
import { getMonthKey, getMonthLabel } from './date.js';

export function getTotalExpenses(expenses) {
  return expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0);
}

export function getCategoryTotals(expenses) {
  return expenses.reduce((totals, expense) => {
    const category = expense.category || 'other';
    totals[category] = (totals[category] || 0) + Number(expense.amount || 0);
    return totals;
  }, {});
}

export function getMonthlyTotals(expenses) {
  const totals = expenses.reduce((result, expense) => {
    const month = getMonthKey(expense.date);
    result[month] = (result[month] || 0) + Number(expense.amount || 0);
    return result;
  }, {});

  return Object.entries(totals)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([month, total]) => ({
      month,
      label: getMonthLabel(month),
      total,
    }));
}

export function getInsights(expenses, currentMonthKey) {
  const categoryTotals = getCategoryTotals(expenses);
  const monthlyTotals = getMonthlyTotals(expenses);
  const highestCategoryEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const currentMonthTotal = monthlyTotals.find((item) => item.month === currentMonthKey)?.total || 0;
  const previousMonthTotal = monthlyTotals.filter((item) => item.month < currentMonthKey).at(-1)?.total || 0;
  const lastThreeMonths = monthlyTotals.filter((item) => item.month <= currentMonthKey).slice(-3);
  const predictedNextMonth =
    lastThreeMonths.length > 0
      ? lastThreeMonths.reduce((sum, month) => sum + month.total, 0) / lastThreeMonths.length
      : 0;

  return {
    highestCategory: highestCategoryEntry
      ? categoryLabels[highestCategoryEntry[0]] || highestCategoryEntry[0]
      : 'No expenses yet',
    currentMonthTotal,
    previousMonthTotal,
    monthlyDifference: currentMonthTotal - previousMonthTotal,
    predictedNextMonth,
  };
}
