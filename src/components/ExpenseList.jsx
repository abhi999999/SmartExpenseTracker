import { categoryLabels } from '../utils/categorizeExpense.js';
import { formatCurrency } from '../utils/currency.js';

function ExpenseList({ expenses, onEdit, onDelete, deletingId }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">History</p>
          <h2>Recent Expenses</h2>
        </div>
      </div>

      {expenses.length === 0 ? (
        <p className="empty-state">No expenses yet. Add your first one above.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.date}</td>
                  <td>{expense.description}</td>
                  <td>
                    <span className={`category-pill ${expense.category}`}>
                      {categoryLabels[expense.category] || 'Other'}
                    </span>
                  </td>
                  <td>{formatCurrency(expense.amount)}</td>
                  <td>
                    <div className="table-actions">
                      <button type="button" className="link-button" onClick={() => onEdit(expense)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="link-button danger"
                        disabled={deletingId === expense.id}
                        onClick={() => onDelete(expense.id)}
                      >
                        {deletingId === expense.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
