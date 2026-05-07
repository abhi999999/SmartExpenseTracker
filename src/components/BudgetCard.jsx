import { useEffect, useState } from 'react';
import { formatCurrency } from '../utils/currency.js';

function BudgetCard({ budget, currentMonthTotal, onSave, saving }) {
  const [amount, setAmount] = useState(budget?.amount || '');
  const budgetAmount = Number(budget?.amount || 0);
  const usagePercent = budgetAmount > 0 ? Math.round((currentMonthTotal / budgetAmount) * 100) : 0;

  useEffect(() => {
    setAmount(budget?.amount || '');
  }, [budget]);

  const alertTone = usagePercent >= 100 ? 'danger' : usagePercent >= 80 ? 'warning' : 'success';
  const alertText =
    budgetAmount === 0
      ? 'Set a monthly budget to enable alerts.'
      : usagePercent >= 100
        ? 'Monthly budget exceeded.'
        : usagePercent >= 80
          ? 'You have reached 80% of your budget.'
          : 'Budget is under control.';

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSave(amount);
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Budget</p>
          <h2>Monthly Budget</h2>
        </div>
      </div>

      <form className="budget-form" onSubmit={handleSubmit}>
        <label>
          Budget Amount
          <input
            min="1"
            onChange={(event) => setAmount(event.target.value)}
            placeholder="30000"
            required
            step="0.01"
            type="number"
            value={amount}
          />
        </label>
        <button type="submit" className="button primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Budget'}
        </button>
      </form>

      <div className={`budget-alert ${alertTone}`}>
        <strong>{alertText}</strong>
        <span>
          {formatCurrency(currentMonthTotal)} spent
          {budgetAmount > 0 ? ` of ${formatCurrency(budgetAmount)} (${usagePercent}%)` : ''}
        </span>
      </div>

      <div className="progress-track" aria-label="Budget progress">
        <div className={`progress-bar ${alertTone}`} style={{ width: `${Math.min(usagePercent, 100)}%` }} />
      </div>
    </section>
  );
}

export default BudgetCard;
