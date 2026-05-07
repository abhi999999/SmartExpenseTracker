import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import { categoryLabels } from '../utils/categorizeExpense.js';

ChartJS.register(ArcElement, CategoryScale, Legend, LinearScale, LineElement, PointElement, Tooltip);

const chartColors = ['#2563eb', '#14b8a6', '#f97316', '#db2777', '#64748b'];

export function CategoryPieChart({ categoryTotals }) {
  const labels = Object.keys(categoryTotals).map((key) => categoryLabels[key] || key);
  const values = Object.values(categoryTotals);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: chartColors,
        borderWidth: 0,
      },
    ],
  };

  return (
    <section className="panel chart-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Breakdown</p>
          <h2>Category Wise</h2>
        </div>
      </div>
      {values.length ? <Pie data={data} /> : <p className="empty-state">Add expenses to see the chart.</p>}
    </section>
  );
}

export function MonthlyLineChart({ monthlyTotals }) {
  const data = {
    labels: monthlyTotals.map((item) => item.label),
    datasets: [
      {
        label: 'Monthly Expenses',
        data: monthlyTotals.map((item) => item.total),
        borderColor: '#2563eb',
        backgroundColor: '#2563eb',
        tension: 0.35,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <section className="panel chart-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Trend</p>
          <h2>Monthly Spending</h2>
        </div>
      </div>
      {monthlyTotals.length ? (
        <div className="line-chart-box">
          <Line data={data} options={options} />
        </div>
      ) : (
        <p className="empty-state">Add expenses to see the monthly trend.</p>
      )}
    </section>
  );
}
