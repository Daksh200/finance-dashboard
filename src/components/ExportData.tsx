import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { useToast } from '../context/ToastContext';

const ExportData: React.FC = () => {
  const { transactions } = useFinance();
  const { showSuccess, showError } = useToast();
  const [isExporting, setIsExporting] = useState(false);

  const exportToCSV = () => {
    if (transactions.length === 0) {
      showError('No Data', 'No transactions to export');
      return;
    }

    setIsExporting(true);

    try {
      // Prepare CSV headers
      const headers = ['Date', 'Category', 'Type', 'Amount'];

      // Prepare CSV data
      const csvData = transactions.map(transaction => [
        new Date(transaction.date).toLocaleDateString(),
        transaction.category,
        transaction.type,
        transaction.amount.toString()
      ]);

      // Combine headers and data
      const csvContent = [headers, ...csvData]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');

      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `finance-transactions-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showSuccess('Export Complete', `Exported ${transactions.length} transactions to CSV`);
      } else {
        showError('Export Failed', 'Your browser does not support file downloads');
      }
    } catch (error) {
      showError('Export Failed', 'An error occurred while exporting data');
    } finally {
      setIsExporting(false);
    }
  };

  const exportToJSON = () => {
    if (transactions.length === 0) {
      showError('No Data', 'No transactions to export');
      return;
    }

    setIsExporting(true);

    try {
      const jsonData = {
        exportDate: new Date().toISOString(),
        totalTransactions: transactions.length,
        transactions: transactions.map(t => ({
          ...t,
          formattedDate: new Date(t.date).toLocaleDateString()
        }))
      };

      const jsonString = JSON.stringify(jsonData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
      const link = document.createElement('a');

      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `finance-data-${new Date().toISOString().split('T')[0]}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showSuccess('Export Complete', `Exported ${transactions.length} transactions to JSON`);
      } else {
        showError('Export Failed', 'Your browser does not support file downloads');
      }
    } catch (error) {
      showError('Export Failed', 'An error occurred while exporting data');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export Data</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        Download your transaction data in CSV or JSON format for backup or analysis.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={exportToCSV}
          disabled={isExporting || transactions.length === 0}
          className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center gap-2"
        >
          <span>📊</span>
          {isExporting ? 'Exporting...' : 'Export CSV'}
        </button>

        <button
          onClick={exportToJSON}
          disabled={isExporting || transactions.length === 0}
          className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center gap-2"
        >
          <span>📄</span>
          {isExporting ? 'Exporting...' : 'Export JSON'}
        </button>
      </div>

      {transactions.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
          No transactions available to export
        </p>
      )}

      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        <p>• CSV format is compatible with Excel and Google Sheets</p>
        <p>• JSON format includes additional metadata</p>
      </div>
    </div>
  );
};

export default ExportData;