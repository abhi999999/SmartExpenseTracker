import { useEffect, useMemo, useState } from 'react';
import BudgetCard from '../components/BudgetCard.jsx';
import { CategoryPieChart, MonthlyLineChart } from '../components/ChartPanel.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ExpenseList from '../components/ExpenseList.jsx';
import InsightsPanel from '../components/InsightsPanel.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getCurrentMonthKey, setMonthlyBudget, subscribeToMonthlyBudget } from '../firebase/budgetService.js';
import {
  addExpense,
  deleteExpense,
  subscribeToUserExpenses,
  updateExpense,
} from '../firebase/expenseService.js';
import { getCategoryTotals, getInsights, getMonthlyTotals, getTotalExpenses } from '../utils/analytics.js';
import { formatCurrency } from '../utils/currency.js';
import { exportExpensesToCsv } from '../utils/csvExport.js';
import { getMonthKey } from '../utils/date.js';

function DashboardContent() {
  const { currentUser } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingExpense, setSavingExpense] = useState(false);
  const [savingBudget, setSavingBudget] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [editingExpense, setEditingExpense] = useState(null);
  const currentMonthKey = getCurrentMonthKey();

  useEffect(() => {
    if (!currentUser) {
      return undefined;
    }

    const unsubscribe = subscribeToUserExpenses(
      currentUser.uid,
      (items) => {
        setExpenses(items);
        setLoading(false);
      },
      (snapshotError) => {
        setError(snapshotError.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
      return undefined;
    }

    return subscribeToMonthlyBudget(
      currentUser.uid,
      currentMonthKey,
      setBudget,
      (snapshotError) => setError(snapshotError.message),
    );
  }, [currentUser, currentMonthKey]);

  const analytics = useMemo(() => {
    const currentMonthExpenses = expenses.filter((expense) => getMonthKey(expense.date) === currentMonthKey);

    return {
      total: getTotalExpenses(expenses),
      currentMonthTotal: getTotalExpenses(currentMonthExpenses),
      categoryTotals: getCategoryTotals(expenses),
      monthlyTotals: getMonthlyTotals(expenses),
      insights: getInsights(expenses, currentMonthKey),
    };
  }, [expenses, currentMonthKey]);

  const handleExpenseSubmit = async (form) => {
    setSavingExpense(true);
    setError('');

    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, form);
        setEditingExpense(null);
      } else {
        await addExpense(currentUser.uid, form);
      }
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSavingExpense(false);
    }
  };

  const handleDelete = async (expenseId) => {
    setDeletingId(expenseId);
    setError('');

    try {
      await deleteExpense(expenseId);
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId('');
    }
  };

  const handleSaveBudget = async (amount) => {
    setSavingBudget(true);
    setError('');

    try {
      await setMonthlyBudget(currentUser.uid, currentMonthKey, amount);
    } catch (budgetError) {
      setError(budgetError.message);
    } finally {
      setSavingBudget(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading dashboard..." />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Track spending with clarity</h1>
        </div>
        <button
          type="button"
          className="button secondary"
          disabled={expenses.length === 0}
          onClick={() => exportExpensesToCsv(expenses)}
        >
          Export CSV
        </button>
      </div>

      <ErrorMessage message={error} />

      <div className="stats-grid">
        <StatCard label="Total Expenses" value={formatCurrency(analytics.total)} />
        <StatCard label="This Month" value={formatCurrency(analytics.currentMonthTotal)} tone="blue" />
        <StatCard label="Transactions" value={expenses.length} tone="green" />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-column wide">
          <ExpenseForm
            editingExpense={editingExpense}
            onCancelEdit={() => setEditingExpense(null)}
            onSubmit={handleExpenseSubmit}
            saving={savingExpense}
          />
          <ExpenseList
            deletingId={deletingId}
            expenses={expenses}
            onDelete={handleDelete}
            onEdit={setEditingExpense}
          />
        </div>

        <div className="dashboard-column">
          <BudgetCard
            budget={budget}
            currentMonthTotal={analytics.currentMonthTotal}
            onSave={handleSaveBudget}
            saving={savingBudget}
          />
          <InsightsPanel insights={analytics.insights} />
        </div>
      </div>

      <div className="charts-grid">
        <CategoryPieChart categoryTotals={analytics.categoryTotals} />
        <MonthlyLineChart monthlyTotals={analytics.monthlyTotals} />
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

export default Dashboard;
