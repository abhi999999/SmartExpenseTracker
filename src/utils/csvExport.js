export function exportExpensesToCsv(expenses) {
  const headers = ['Date', 'Description', 'Category', 'Amount'];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.description,
    expense.category,
    Number(expense.amount || 0).toFixed(2),
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
