import React from 'react';
import { useFinance } from '../context/FinanceContext';
import {
  getHighestSpendingCategory,
  getMonthlyComparison,
  getSpendingTrend,
} from '../utils/insightsHelpers';

const InsightsSection: React.FC = () => {
  const { transactions } = useFinance();

  const highestCategory = getHighestSpendingCategory(transactions);
  const monthlyComparison = getMonthlyComparison(transactions);
  const spendingTrend = getSpendingTrend(transactions);

  const InsightCard = ({
    title,
    value,
    label,
    trend,
    icon,
    color,
  }: {
    title: string;
    value: string | number;
    label: string;
    trend?: { value: number; isIncreased: boolean };
    icon: string;
    color: string;
  }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className={`text-2xl font-bold mt-2 ${color}`}>{value}</p>
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-gray-700 text-xs">{label}</p>
        {trend && (
          <span className={`text-xs font-semibold ${trend.isIncreased ? 'text-red-600' : 'text-green-600'}`}>
            {trend.isIncreased ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Insights</h2>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {highestCategory ? (
          <InsightCard
            title="Highest Spending Category"
            value={highestCategory.category}
            label={`$${highestCategory.amount.toLocaleString()}`}
            icon="💸"
            color="text-indigo-600"
          />
        ) : (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500">No expense data</p>
          </div>
        )}

        <InsightCard
          title="This Month vs Last Month"
          value={`$${monthlyComparison.currentMonth.toLocaleString()}`}
          label={`Last month: $${monthlyComparison.lastMonth.toLocaleString()}`}
          trend={{
            value: monthlyComparison.percentageChange,
            isIncreased: monthlyComparison.isIncreased,
          }}
          icon="📊"
          color={monthlyComparison.isIncreased ? 'text-red-600' : 'text-green-600'}
        />

        <InsightCard
          title="7-Day Spending Trend"
          value={`$${spendingTrend.lastSevenDays.toLocaleString()}`}
          label={`Previous 7 days: $${spendingTrend.previousSevenDays.toLocaleString()}`}
          trend={{
            value: spendingTrend.percentageChange,
            isIncreased: spendingTrend.isIncreased,
          }}
          icon="📈"
          color={spendingTrend.isIncreased ? 'text-red-600' : 'text-green-600'}
        />
      </div>

      {/* Additional Insights */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-6 text-white shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">💡 Smart Tip</h3>
            <p className="text-indigo-100">
              {monthlyComparison.isIncreased
                ? `Your spending has increased by ${monthlyComparison.percentageChange}% this month. Consider reviewing your expenses to stay on budget.`
                : `Great job! Your spending decreased by ${Math.abs(monthlyComparison.percentageChange)}% this month. Keep it up! 🎉`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsSection;