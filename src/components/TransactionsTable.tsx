import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import SearchInput from './SearchInput';
import ConfirmationDialog from './ConfirmationDialog';

type SortBy = 'date' | 'amount';
type SortOrder = 'asc' | 'desc';

const TransactionsTable: React.FC = () => {
  const { transactions, searchQuery, setSearchQuery, filterType, setFilterType, canEditTransactions, deleteTransaction } = useFinance();
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<number | null>(null);

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter((t) => {
      const matchesSearch = t.category
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || t.type === filterType;
      return matchesSearch && matchesType;
    });

    // Sort transactions
    filtered.sort((a, b) => {
      let compareValue = 0;

      if (sortBy === 'date') {
        compareValue = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        compareValue = a.amount - b.amount;
      }

      return sortOrder === 'asc' ? compareValue : -compareValue;
    });

    return filtered;
  }, [transactions, searchQuery, filterType, sortBy, sortOrder]);

  const handleSort = (column: SortBy) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const getSortIcon = (column: SortBy) => {
    if (sortBy !== column) return '↕️';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const handleDelete = (id: number) => {
    setTransactionToDelete(id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (transactionToDelete) {
      setDeletingId(transactionToDelete);
      deleteTransaction(transactionToDelete);
      setDeletingId(null);
      setTransactionToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteDialog(false);
    setTransactionToDelete(null);
  };

  return (
    <>
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {/* Header with filters and search */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Transactions</h3>
          {canEditTransactions && (
            <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-medium">
              Admin - Can Edit
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search by category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Category
            </label>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="e.g., Food, Travel, Bills..."
            />
          </div>

          {/* Filter by type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'income' | 'expense')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-ring"
            >
              <option value="all">All Transactions</option>
              <option value="income">Income Only</option>
              <option value="expense">Expenses Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      {filteredTransactions.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    <button
                      onClick={() => handleSort('date')}
                      className="flex items-center gap-1 hover:text-gray-900 transition-colors"
                    >
                      Date <span className="text-xs">{getSortIcon('date')}</span>
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Type
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                    <button
                      onClick={() => handleSort('amount')}
                      className="flex items-center justify-end gap-1 w-full hover:text-gray-900 transition-colors"
                    >
                      Amount <span className="text-xs">{getSortIcon('amount')}</span>
                    </button>
                  </th>
                  {canEditTransactions && (
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                      Action
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition-all ${
                      deletingId === transaction.id ? 'opacity-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {transaction.category}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          transaction.type === 'income'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {transaction.type === 'income' ? '↓ Income' : '↑ Expense'}
                      </span>
                    </td>
                    <td
                      className={`px-6 py-4 text-sm font-semibold text-right ${
                        transaction.type === 'income'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}$
                      {transaction.amount.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                    {canEditTransactions && (
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          disabled={deletingId === transaction.id}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded transition-colors disabled:opacity-50"
                          title="Delete transaction"
                        >
                          🗑️
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer with summary */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row sm:justify-between gap-4 text-sm">
            <span className="text-gray-600">
              Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
            </span>
            <div className="flex flex-col sm:flex-row gap-6 text-gray-700">
              <span>
                Income:{' '}
                <span className="font-semibold text-green-600">
                  $
                  {filteredTransactions
                    .filter((t) => t.type === 'income')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </span>
              <span>
                Expenses:{' '}
                <span className="font-semibold text-red-600">
                  $
                  {filteredTransactions
                    .filter((t) => t.type === 'expense')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </span>
            </div>
          </div>
        </>
      ) : (
        <div className="p-12 text-center">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-gray-600 font-medium">No transactions found</p>
          <p className="text-gray-500 text-sm mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>

    <ConfirmationDialog
      isOpen={showDeleteDialog}
      onClose={cancelDelete}
      onConfirm={confirmDelete}
      title="Delete Transaction"
      message="Are you sure you want to delete this transaction? This action cannot be undone."
      confirmText="Delete"
      cancelText="Cancel"
      confirmButtonColor="red"
      isLoading={deletingId !== null}
    />
  </>
  );
};

export default TransactionsTable;