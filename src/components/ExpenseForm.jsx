import { useEffect, useState } from 'react';
import { getTodayInputValue } from '../utils/date.js';

const initialValues = {
  amount: '',
  description: '',
  date: getTodayInputValue(),
};

function ExpenseForm({ editingExpense, onCancelEdit, onSubmit, saving }) {
  const [form, setForm] = useState(initialValues);

  useEffect(() => {
    if (editingExpense) {
      setForm({
        amount: editingExpense.amount,
        description: editingExpense.description,
        date: editingExpense.date,
      });
    } else {
      setForm(initialValues);
    }
  }, [editingExpense]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialValues);
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Expense</p>
          <h2>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Amount
          <input
            min="1"
            name="amount"
            onChange={handleChange}
            placeholder="1200"
            required
            step="0.01"
            type="number"
            value={form.amount}
          />
        </label>

        <label>
          Description
          <input
            name="description"
            onChange={handleChange}
            placeholder="Dinner, taxi, internet bill"
            required
            type="text"
            value={form.description}
          />
        </label>

        <label>
          Date
          <input name="date" onChange={handleChange} required type="date" value={form.date} />
        </label>

        <div className="form-actions">
          {editingExpense && (
            <button type="button" className="button secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
          <button type="submit" className="button primary" disabled={saving}>
            {saving ? 'Saving...' : editingExpense ? 'Update Expense' : 'Add Expense'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
