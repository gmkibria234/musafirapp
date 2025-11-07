import { useEffect, useState } from 'react';
import { useDataStore } from '../store/dataStore';
import { useAuthStore } from '../store/authStore';
import { DollarSign, TrendingDown, Package, Users, TrendingUp, AlertCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { isWithinInterval, parseISO } from 'date-fns';
import DateRangeFilter from '../components/DateRangeFilter';

export default function DashboardPage() {
  const { incomes, expenses, dues, items, partners, staffs, loadData } = useDataStore();
  const currentUser = useAuthStore(state => state.currentUser);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    loadData();
  }, [loadData]);

  const getFilteredData = () => {
    if (!startDate || !endDate) {
      return { filteredIncomes: incomes, filteredExpenses: expenses, filteredDues: dues };
    }

    const start = parseISO(startDate);
    const end = parseISO(endDate);

    const filteredIncomes = incomes.filter(income => {
      const incomeDate = parseISO(income.date);
      return isWithinInterval(incomeDate, { start, end });
    });

    const filteredExpenses = expenses.filter(expense => {
      const expenseDate = parseISO(expense.date);
      return isWithinInterval(expenseDate, { start, end });
    });

    const filteredDues = dues.filter(due => {
      const dueDate = parseISO(due.date);
      return isWithinInterval(dueDate, { start, end });
    });

    return { filteredIncomes, filteredExpenses, filteredDues };
  };

  const { filteredIncomes, filteredExpenses, filteredDues } = getFilteredData();
  const totalIncome = filteredIncomes.reduce((sum, income) => sum + income.amount, 0);
  const totalExpense = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalDue = filteredDues.reduce((sum, due) => sum + due.amount, 0);
  const profit = totalIncome - totalExpense - totalDue;

  const stats = [
    {
      title: 'Total Income',
      value: `৳${totalIncome.toFixed(2)}`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
      textColor: 'text-green-100',
    },
    {
      title: 'Total Expenses',
      value: `৳${totalExpense.toFixed(2)}`,
      icon: TrendingDown,
      color: 'from-red-500 to-rose-600',
      textColor: 'text-red-100',
    },
    {
      title: profit >= 0 ? 'Profit' : 'Loss',
      value: `৳${Math.abs(profit).toFixed(2)}`,
      icon: TrendingUp,
      color: profit >= 0 ? 'from-blue-500 to-indigo-600' : 'from-orange-500 to-red-600',
      textColor: profit >= 0 ? 'text-blue-100' : 'text-orange-100',
    },
    {
      title: 'Total Due',
      value: `৳${totalDue.toFixed(2)}`,
      icon: AlertCircle,
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-100',
    },
  ];

  const quickStats = [
    { label: 'Menu Items', value: items.length, icon: Package },
    { label: 'Partners', value: partners.length, icon: Users },
    { label: 'Staff Members', value: staffs.length, icon: Users },
    { label: 'Due Entries', value: filteredDues.length, icon: AlertTriangle },
  ];

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back, {currentUser?.name}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Here's an overview of your restaurant business
        </p>
      </div>

      {/* Date Range Filter */}
      <DateRangeFilter
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onReset={handleReset}
      />

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl shadow-lg p-6 text-white`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className={`${stat.textColor} text-sm`}>{stat.title}</p>
                <Icon className="w-8 h-8 opacity-80" />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Income</h3>
          <div className="space-y-3">
            {filteredIncomes.slice(-5).reverse().map(income => (
              <div key={income.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{income.description}</p>
                  <p className="text-xs text-gray-500">{new Date(income.date).toLocaleDateString()}</p>
                </div>
                <p className="text-sm font-semibold text-green-600">৳{income.amount.toFixed(2)}</p>
              </div>
            ))}
            {filteredIncomes.length === 0 && (
              <p className="text-center text-gray-500 py-4">No income entries in selected period</p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Expenses</h3>
          <div className="space-y-3">
            {filteredExpenses.slice(-5).reverse().map(expense => (
              <div key={expense.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{expense.description}</p>
                  <p className="text-xs text-gray-500">{new Date(expense.date).toLocaleDateString()}</p>
                </div>
                <p className="text-sm font-semibold text-red-600">৳{expense.amount.toFixed(2)}</p>
              </div>
            ))}
            {filteredExpenses.length === 0 && (
              <p className="text-center text-gray-500 py-4">No expense entries in selected period</p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Due</h3>
          <div className="space-y-3">
            {filteredDues.slice(-5).reverse().map(due => (
              <div key={due.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{due.description}</p>
                  <p className="text-xs text-gray-500">{new Date(due.date).toLocaleDateString()}</p>
                </div>
                <p className="text-sm font-semibold text-amber-600">৳{due.amount.toFixed(2)}</p>
              </div>
            ))}
            {filteredDues.length === 0 && (
              <p className="text-center text-gray-500 py-4">No due entries in selected period</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
