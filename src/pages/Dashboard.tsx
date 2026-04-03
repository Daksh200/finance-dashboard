import React, { useState } from 'react';
import SummaryCard from '../components/SummaryCard';
import BalanceChart from '../components/BalanceChart';
import ExpensePieChart from '../components/ExpensePieChart';
import TransactionsTable from '../components/TransactionsTable';
import InsightsSection from '../components/InsightsSection';
import ExportData from '../components/ExportData';
import AddTransactionModal from '../components/AddTransactionModal';
import { useFinance } from '../context/FinanceContext';
import {
  calculateStats,
  getCategoryExpenses,
  getBalanceOverTime,
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const { transactions, isDarkMode, userRole } = useFinance();
  const [activeTab, setActiveTab] = useState<'overview' | 'insights' | 'export'>('overview');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const stats = calculateStats(transactions);
  const categoryExpenses = getCategoryExpenses(transactions);
  const balanceOverTime = getBalanceOverTime(transactions);

  const textClass = isDarkMode ? 'text-white' : 'text-gray-900';
  const subTextClass = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const tabBgClass = isDarkMode ? 'bg-gray-800' : 'bg-gray-100';
  const tabActiveClass = isDarkMode ? 'text-white border-indigo-500' : 'text-gray-900 border-indigo-500';

  return (
    <div className="space-y-6">
      {/* Header with Add Transaction Button */}
      <div className="flex justify-between items-center">
        <h1 className={`text-2xl font-bold ${textClass}`}>Finance Dashboard</h1>
        {userRole === 'admin' && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center gap-2"
          >
            <span>+</span>
            Add Transaction
          </button>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-gray-300">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-2 px-4 font-medium transition-colors ${
            activeTab === 'overview'
              ? `${tabActiveClass} border-b-2 border-indigo-500`
              : `${subTextClass} hover:${textClass}`
          }`}
        >
          📊 Overview
        </button>
        <button
          onClick={() => setActiveTab('insights')}
          className={`pb-2 px-4 font-medium transition-colors ${
            activeTab === 'insights'
              ? `${tabActiveClass} border-b-2 border-indigo-500`
              : `${subTextClass} hover:${textClass}`
          }`}
        >
          💡 Insights
        </button>
        <button
          onClick={() => setActiveTab('export')}
          className={`pb-2 px-4 font-medium transition-colors ${
            activeTab === 'export'
              ? `${tabActiveClass} border-b-2 border-indigo-500`
              : `${subTextClass} hover:${textClass}`
          }`}
        >
          📤 Export
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard
              title="Total Balance"
              value={stats.totalBalance}
              icon="💰"
              color="primary"
            />
            <SummaryCard
              title="Total Income"
              value={stats.totalIncome}
              icon="📈"
              color="success"
            />
            <SummaryCard
              title="Total Expenses"
              value={stats.totalExpenses}
              icon="📉"
              color="danger"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BalanceChart data={balanceOverTime} />
            <ExpensePieChart data={categoryExpenses} />
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="animate-fadeIn">
          <InsightsSection />
        </div>
      )}

      {/* Export Tab */}
      {activeTab === 'export' && (
        <div className="animate-fadeIn">
          <ExportData />
        </div>
      )}

      {/* Transactions Table (always visible) */}
      <TransactionsTable />

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;