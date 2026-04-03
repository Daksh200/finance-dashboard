// Mock transactions data
export const transactions = [
  {
    id: 1,
    date: '2024-12-20',
    amount: 2500,
    category: 'Salary',
    type: 'income',
  },
  {
    id: 2,
    date: '2024-12-19',
    amount: 450,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 3,
    date: '2024-12-18',
    amount: 120,
    category: 'Travel',
    type: 'expense',
  },
  {
    id: 4,
    date: '2024-12-17',
    amount: 890,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: 5,
    date: '2024-12-16',
    amount: 1200,
    category: 'Bills',
    type: 'expense',
  },
  {
    id: 6,
    date: '2024-12-15',
    amount: 500,
    category: 'Freelance',
    type: 'income',
  },
  {
    id: 7,
    date: '2024-12-14',
    amount: 75,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 8,
    date: '2024-12-13',
    amount: 150,
    category: 'Travel',
    type: 'expense',
  },
  {
    id: 9,
    date: '2024-12-12',
    amount: 320,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: 10,
    date: '2024-12-11',
    amount: 2500,
    category: 'Salary',
    type: 'income',
  },
  {
    id: 11,
    date: '2024-12-10',
    amount: 200,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 12,
    date: '2024-12-09',
    amount: 600,
    category: 'Bills',
    type: 'expense',
  },
  {
    id: 13,
    date: '2024-12-08',
    amount: 1500,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: 14,
    date: '2024-12-07',
    amount: 250,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 15,
    date: '2024-12-06',
    amount: 800,
    category: 'Freelance',
    type: 'income',
  },
];

// Calculate summary statistics
export const calculateStats = (transactionList) => {
  const income = transactionList
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactionList
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalIncome: income,
    totalExpenses: expenses,
    totalBalance: income - expenses,
  };
};

// Get category-wise expenses for pie chart
export const getCategoryExpenses = (transactionList) => {
  const categoryMap = {};

  transactionList
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = 0;
      }
      categoryMap[t.category] += t.amount;
    });

  return Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));
};

// Generate balance over time for line chart
export const getBalanceOverTime = (transactionList) => {
  const sortedTransactions = [...transactionList].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  let balance = 0;
  const chartData = [];

  sortedTransactions.forEach((t) => {
    balance += t.type === 'income' ? t.amount : -t.amount;
    chartData.push({
      date: t.date,
      balance,
    });
  });

  return chartData;
};