import React from 'react';

interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: number;
  color?: 'primary' | 'success' | 'danger';
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  icon,
  trend,
  color = 'primary',
}) => {
  const colorClasses = {
    primary: 'border-l-4 border-indigo-600',
    success: 'border-l-4 border-green-600',
    danger: 'border-l-4 border-red-600',
  };

  const trendColors = {
    primary: 'text-indigo-600',
    success: 'text-green-600',
    danger: 'text-red-600',
  };

  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            ${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          {trend !== undefined && (
            <p className={`text-sm mt-2 ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xl ${trendColors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;