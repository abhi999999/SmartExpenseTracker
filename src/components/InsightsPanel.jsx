import { formatCurrency } from '../utils/currency.js';

function InsightsPanel({ insights }) {
  const comparisonText =
    insights.monthlyDifference === 0
      ? 'No change from previous month'
      : `${insights.monthlyDifference > 0 ? '+' : ''}${formatCurrency(insights.monthlyDifference)} vs previous month`;

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Insights</p>
          <h2>Smart Summary</h2>
        </div>
      </div>

      <div className="insight-grid">
        <div>
          <span>Highest Spending Category</span>
          <strong>{insights.highestCategory}</strong>
        </div>
        <div>
          <span>Monthly Comparison</span>
          <strong>{comparisonText}</strong>
        </div>
        <div>
          <span>Next Month Prediction</span>
          <strong>{formatCurrency(insights.predictedNextMonth)}</strong>
        </div>
      </div>
    </section>
  );
}

export default InsightsPanel;
