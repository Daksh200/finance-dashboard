import { Transaction } from '../context/FinanceContext';

// Get highest spending category
export const getHighestSpendingCategory = (transactions: Transaction[]) => {
  const categoryMap: { [key: string]: number } = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = 0;
      }
      categoryMap[t.category] += t.amount;
    });

  if (Object.keys(categoryMap).length === 0) {
    return null;
  }

  const highestCategory = Object.entries(categoryMap).reduce((prev, current) =>
    prev[1] > current[1] ? prev : current
  );

  return {
    category: highestCategory[0],
    amount: highestCategory[1],
  };
};

// Get current month and last month data
export const getMonthlyComparison = (transactions: Transaction[]) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
  const lastMonthYear = lastMonthDate.getFullYear();
  const lastMonth = lastMonthDate.getMonth();

  const currentMonthExpenses = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return (
        t.type === 'expense' &&
        tDate.getMonth() === currentMonth &&
        tDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthExpenses = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return (
        t.type === 'expense' &&
        tDate.getMonth() === lastMonth &&
        tDate.getFullYear() === lastMonthYear
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const difference = currentMonthExpenses - lastMonthExpenses;
  const percentageChange =
    lastMonthExpenses === 0
      ? 100
      : ((difference / lastMonthExpenses) * 100).toFixed(1);

  return {
    currentMonth: currentMonthExpenses,
    lastMonth: lastMonthExpenses,
    difference,
    percentageChange: parseFloat(percentageChange as string),
    isIncreased: difference > 0,
  };
};

// Get spending trend (last 7 days vs previous 7 days)
export const getSpendingTrend = (transactions: Transaction[]) => {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const lastSevenDays = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return t.type === 'expense' && tDate >= sevenDaysAgo && tDate <= now;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const previousSevenDays = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return t.type === 'expense' && tDate >= fourteenDaysAgo && tDate < sevenDaysAgo;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const difference = lastSevenDays - previousSevenDays;
  const percentageChange =
    previousSevenDays === 0
      ? 100
      : ((difference / previousSevenDays) * 100).toFixed(1);

  return {
    lastSevenDays,
    previousSevenDays,
    difference,
    percentageChange: parseFloat(percentageChange as string),
    isIncreased: difference > 0,
  };
};

// Get average daily spending
export const getAverageDailySpending = (transactions: Transaction[]) => {
  const expenses = transactions.filter((t) => t.type === 'expense');

  if (expenses.length === 0) {
    return 0;
  }

  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  const averageDaily = (totalExpenses / 30).toFixed(2); // Assuming 30 days

  return parseFloat(averageDaily);
};