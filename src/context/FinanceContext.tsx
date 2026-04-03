import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { transactions as initialTransactions } from '../data/mockData';

export type UserRole = 'Viewer' | 'Admin' | 'Manager' | 'Analyst';

export interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
}

interface FinanceContextType {
  // Transaction management
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: number) => void;
  
  // Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterType: 'all' | 'income' | 'expense';
  setFilterType: (type: 'all' | 'income' | 'expense') => void;
  
  // User role
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  canEditTransactions: boolean;
  
  // Theme
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

interface FinanceProviderProps {
  children: ReactNode;
}

export const FinanceProvider: React.FC<FinanceProviderProps> = ({ children }) => {
  // Load from localStorage or use default
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('financeTransactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [userRole, setUserRole] = useState<UserRole>('Admin');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Calculate permissions based on role
  const canEditTransactions = userRole === 'Admin';

  // Auto-save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('financeTransactions', JSON.stringify(transactions));
  }, [transactions]);

  // Auto-save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    if (!canEditTransactions) {
      throw new Error('You do not have permission to add transactions');
    }
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.max(...transactions.map((t) => t.id), 0) + 1,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id: number) => {
    if (!canEditTransactions) {
      throw new Error('You do not have permission to delete transactions');
    }
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const value: FinanceContextType = {
    transactions,
    addTransaction,
    deleteTransaction,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    userRole,
    setUserRole,
    canEditTransactions,
    isDarkMode,
    setIsDarkMode,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = (): FinanceContextType => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};