import { useEffect, useState } from 'react';
import { useDataStore } from '../store/dataStore';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { BarChart3, Download } from 'lucide-react';
import { format, parseISO, isWithinInterval } from 'date-fns';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import DateRangeFilter from '../components/DateRangeFilter';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ReportsPage() {
  const { incomes, expenses, dues, loadData } = useDataStore();
  const [chartData, setChartData] = useState<any>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    // Filter data by date range
    let filteredIncomes = incomes;
    let filteredExpenses = expenses;
    let filteredDues = dues;

    if (startDate && endDate) {
      const start = parseISO(startDate);
      const end = parseISO(endDate);

      filteredIncomes = incomes.filter(income => {
        const incomeDate = parseISO(income.date);
        return isWithinInterval(incomeDate, { start, end });
      });

      filteredExpenses = expenses.filter(expense => {
        const expenseDate = parseISO(expense.date);
        return isWithinInterval(expenseDate, { start, end });
      });

      filteredDues = dues.filter(due => {
        const dueDate = parseISO(due.date);
        return isWithinInterval(dueDate, { start, end });
      });
    }

    if (filteredIncomes.length === 0 && filteredExpenses.length === 0 && filteredDues.length === 0) {
      setChartData(null);
      return;
    }

    // Group by date
    const dateMap = new Map<string, { income: number; expense: number; due: number }>();

    filteredIncomes.forEach(income => {
      const date = format(parseISO(income.date), 'MMM dd');
      const current = dateMap.get(date) || { income: 0, expense: 0, due: 0 };
      dateMap.set(date, { ...current, income: current.income + income.amount });
    });

    filteredExpenses.forEach(expense => {
      const date = format(parseISO(expense.date), 'MMM dd');
      const current = dateMap.get(date) || { income: 0, expense: 0, due: 0 };
      dateMap.set(date, { ...current, expense: current.expense + expense.amount });
    });

    filteredDues.forEach(due => {
      const date = format(parseISO(due.date), 'MMM dd');
      const current = dateMap.get(date) || { income: 0, expense: 0, due: 0 };
      dateMap.set(date, { ...current, due: current.due + due.amount });
    });

    const sortedDates = Array.from(dateMap.keys()).sort((a, b) => {
      const dateA = new Date(a);
      const dateB = new Date(b);
      return dateA.getTime() - dateB.getTime();
    });

    const incomeData = sortedDates.map(date => dateMap.get(date)?.income || 0);
    const expenseData = sortedDates.map(date => dateMap.get(date)?.expense || 0);
    const dueData = sortedDates.map(date => dateMap.get(date)?.due || 0);
    const profitData = sortedDates.map((date, i) => incomeData[i] - expenseData[i]);

    setChartData({
      labels: sortedDates,
      datasets: [
        {
          label: 'Income (৳)',
          data: incomeData,
          borderColor: 'rgb(34, 197, 94)',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          tension: 0.4,
        },
        {
          label: 'Expenses (৳)',
          data: expenseData,
          borderColor: 'rgb(239, 68, 68)',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          tension: 0.4,
        },
        {
          label: 'Due (৳)',
          data: dueData,
          borderColor: 'rgb(251, 191, 36)',
          backgroundColor: 'rgba(251, 191, 36, 0.15)',
          tension: 0.4,
        },
        {
          label: 'Profit (৳)',
          data: profitData,
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
        },
      ],
    });
  }, [incomes, expenses, dues, startDate, endDate]);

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

  const barData = {
    labels: ['Income', 'Expenses', 'Due', 'Profit'],
    datasets: [
      {
        label: 'Amount (৳)',
        data: [totalIncome, totalExpense, totalDue, profit],
        backgroundColor: [
          'rgba(34, 197, 94, 0.6)',
          'rgba(239, 68, 68, 0.6)',
          'rgba(251, 191, 36, 0.6)',
          'rgba(59, 130, 246, 0.6)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(239, 68, 68)',
          'rgb(251, 191, 36)',
          'rgb(59, 130, 246)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('Restaurant Financial Report', 14, 20);
    
    // Date range
    doc.setFontSize(10);
    if (startDate && endDate) {
      doc.text(`Period: ${format(parseISO(startDate), 'MMM dd, yyyy')} - ${format(parseISO(endDate), 'MMM dd, yyyy')}`, 14, 30);
    } else {
      doc.text('Period: All Time', 14, 30);
    }
    
    // Summary
    doc.setFontSize(12);
    doc.text('Financial Summary', 14, 40);
    doc.setFontSize(10);
    doc.text(`Total Income: ৳${totalIncome.toFixed(2)}`, 14, 48);
    doc.text(`Total Expenses: ৳${totalExpense.toFixed(2)}`, 14, 55);
    doc.text(`Total Due: ৳${totalDue.toFixed(2)}`, 14, 62);
    doc.text(`${profit >= 0 ? 'Profit' : 'Loss'}: ৳${Math.abs(profit).toFixed(2)}`, 14, 69);
    
    // Income Table
    doc.setFontSize(12);
    doc.text('Income Entries', 14, 82);
    
    autoTable(doc, {
      startY: 87,
      head: [['Date', 'Description', 'Amount (৳)', 'Added By']],
      body: filteredIncomes.map(income => [
        format(parseISO(income.date), 'MMM dd, yyyy'),
        income.description,
        income.amount.toFixed(2),
        income.createdBy,
      ]),
      theme: 'grid',
      headStyles: { fillColor: [34, 197, 94] },
    });
    
    const incomeBottom = (doc as any).lastAutoTable.finalY || 87;
    doc.setFontSize(12);
    doc.text('Expense Entries', 14, incomeBottom + 10);
    
    autoTable(doc, {
      startY: incomeBottom + 15,
      head: [['Date', 'Description', 'Amount (৳)', 'Added By']],
      body: filteredExpenses.map(expense => [
        format(parseISO(expense.date), 'MMM dd, yyyy'),
        expense.description,
        expense.amount.toFixed(2),
        expense.createdBy,
      ]),
      theme: 'grid',
      headStyles: { fillColor: [239, 68, 68] },
    });
    
    const expenseBottom = (doc as any).lastAutoTable.finalY || incomeBottom + 15;
    doc.setFontSize(12);
    doc.text('Due Entries', 14, expenseBottom + 10);
    
    autoTable(doc, {
      startY: expenseBottom + 15,
      head: [['Date', 'Description', 'Amount (৳)', 'Recorded By']],
      body: filteredDues.map(due => [
        format(parseISO(due.date), 'MMM dd, yyyy'),
        due.description,
        due.amount.toFixed(2),
        due.createdBy,
      ]),
      theme: 'grid',
      headStyles: { fillColor: [251, 191, 36] },
    });
    
    // Save
    const fileName = startDate && endDate 
      ? `report_${startDate}_to_${endDate}.pdf`
      : `report_${format(new Date(), 'yyyy-MM-dd')}.pdf`;
    doc.save(fileName);
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
          <p className="text-gray-600 mt-1">Financial analytics and insights</p>
        </div>
        <button
          onClick={exportToPDF}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
        >
          <Download className="w-5 h-5 mr-2" />
          Export PDF
        </button>
      </div>

      {/* Date Range Filter */}
      <DateRangeFilter
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onReset={handleReset}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm">Total Income</p>
          <p className="text-3xl font-bold mt-2">৳{totalIncome.toFixed(2)}</p>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-red-100 text-sm">Total Expenses</p>
          <p className="text-3xl font-bold mt-2">৳{totalExpense.toFixed(2)}</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <p className="text-amber-100 text-sm">Total Due</p>
          <p className="text-3xl font-bold mt-2">৳{totalDue.toFixed(2)}</p>
        </div>
        
        <div className={`bg-gradient-to-br ${profit >= 0 ? 'from-blue-500 to-indigo-600' : 'from-orange-500 to-red-600'} rounded-xl shadow-lg p-6 text-white`}>
          <p className={`${profit >= 0 ? 'text-blue-100' : 'text-orange-100'} text-sm`}>
            {profit >= 0 ? 'Profit' : 'Loss'}
          </p>
          <p className="text-3xl font-bold mt-2">৳{Math.abs(profit).toFixed(2)}</p>
        </div>
      </div>

      {/* Data Tables */}
      <div className="space-y-6">
        {/* Income Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
            <h2 className="text-xl font-semibold text-gray-800">Income Entries</h2>
            <p className="text-sm text-gray-600 mt-1">Total: ৳{totalIncome.toFixed(2)}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount (৳)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Added By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredIncomes.length > 0 ? (
                  filteredIncomes.map((income) => (
                    <tr key={income.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(parseISO(income.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{income.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                        ৳{income.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {income.createdBy}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-sm text-gray-500">
                      No income entries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-red-50 to-rose-50 border-b border-red-100">
            <h2 className="text-xl font-semibold text-gray-800">Expense Entries</h2>
            <p className="text-sm text-gray-600 mt-1">Total: ৳{totalExpense.toFixed(2)}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount (৳)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Added By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(parseISO(expense.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{expense.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">
                        ৳{expense.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {expense.createdBy}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-sm text-gray-500">
                      No expense entries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Due Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
            <h2 className="text-xl font-semibold text-gray-800">Due Entries</h2>
            <p className="text-sm text-gray-600 mt-1">Total: ৳{totalDue.toFixed(2)}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount (৳)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recorded By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDues.length > 0 ? (
                  filteredDues.map((due) => (
                    <tr key={due.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(parseISO(due.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{due.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-amber-600">
                        ৳{due.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {due.createdBy}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-sm text-gray-500">
                      No due entries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Charts */}
      {chartData ? (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Income vs Expenses Trend (Line Chart)</h2>
            <div className="h-80">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Financial Summary (Bar Chart)</h2>
            <div className="h-80">
              <Bar data={barData} options={chartOptions} />
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No data available for charts</p>
          <p className="text-gray-400 text-sm mt-2">Add income and expense entries to see analytics</p>
        </div>
      )}
    </div>
  );
}
