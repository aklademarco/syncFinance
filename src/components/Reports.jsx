import React, { useState } from "react";
import Header from "./Header";
import { useTheme } from "../hooks/useTheme";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Download, FileText, FileSpreadsheet, Calendar, TrendingUp, PieChart, BarChart3 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedReport, setSelectedReport] = useState('summary');
  const { theme } = useTheme();
  
  // Determine if we're in dark mode
  const isDarkMode = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  // Chart text colors based on theme
  const textColor = isDarkMode ? '#ffffff' : '#374151';
  const gridColor = isDarkMode ? '#374151' : '#e5e7eb';

  // Sample data - in real app this would come from your state/API
  const reportData = {
    summary: {
      totalIncome: 50000,
      totalExpenses: 20000,
      netSavings: 30000,
      transactionCount: 45,
      topCategories: [
        { category: 'Housing', amount: 5000, percentage: 25 },
        { category: 'Food', amount: 5500, percentage: 27.5 },
        { category: 'Transportation', amount: 4000, percentage: 20 },
        { category: 'Entertainment', amount: 3000, percentage: 15 },
        { category: 'Utilities', amount: 2500, percentage: 12.5 }
      ]
    },
    transactions: [
      { date: '2024-01-15', category: 'Salary', type: 'Income', amount: 25000, note: 'Monthly paycheck' },
      { date: '2024-01-16', category: 'Groceries', type: 'Expense', amount: 500, note: 'Weekly shopping' },
      { date: '2024-01-17', category: 'Utilities', type: 'Expense', amount: 1000, note: 'Electricity bill' },
      { date: '2024-01-18', category: 'Entertainment', type: 'Expense', amount: 750, note: 'Movie night' },
      { date: '2024-01-19', category: 'Transportation', type: 'Expense', amount: 2000, note: 'Fuel and maintenance' }
    ],
    budget: [
      { category: 'Housing', budgeted: 6000, spent: 5000, remaining: 1000, status: 'On Track' },
      { category: 'Food', budgeted: 5000, spent: 5500, remaining: -500, status: 'Over Budget' },
      { category: 'Transportation', budgeted: 4500, spent: 4000, remaining: 500, status: 'On Track' },
      { category: 'Entertainment', budgeted: 2500, spent: 3000, remaining: -500, status: 'Over Budget' },
      { category: 'Utilities', budgeted: 3000, spent: 2500, remaining: 500, status: 'On Track' }
    ]
  };

  // Chart data for expenses by category
  const expenseChartData = {
    labels: reportData.summary.topCategories.map(cat => cat.category),
    datasets: [{
      data: reportData.summary.topCategories.map(cat => cat.amount),
      backgroundColor: [
        'rgba(45, 212, 191, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(139, 92, 246, 0.8)'
      ],
      borderColor: [
        'rgba(45, 212, 191, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(59, 130, 246, 1)',
        'rgba(251, 191, 36, 1)',
        'rgba(139, 92, 246, 1)'
      ],
      borderWidth: 1
    }]
  };

  // Monthly trend data
  const trendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Income',
        data: [50000, 52000, 48000, 51000, 50000, 53000],
        borderColor: 'rgba(45, 212, 191, 1)',
        backgroundColor: 'rgba(45, 212, 191, 0.2)',
        tension: 0.1,
      },
      {
        label: 'Expenses',
        data: [20000, 18000, 22000, 19000, 20000, 21000],
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        tension: 0.1,
      }
    ]
  };

  // Export to PDF function
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('Financial Report', 20, 20);
    
    // Add period
    doc.setFontSize(12);
    doc.text(`Period: ${selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}`, 20, 35);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);

    // Summary section
    doc.setFontSize(16);
    doc.text('Financial Summary', 20, 65);
    
    doc.setFontSize(12);
    doc.text(`Total Income: GH₵${reportData.summary.totalIncome.toLocaleString()}`, 20, 80);
    doc.text(`Total Expenses: GH₵${reportData.summary.totalExpenses.toLocaleString()}`, 20, 90);
    doc.text(`Net Savings: GH₵${reportData.summary.netSavings.toLocaleString()}`, 20, 100);
    doc.text(`Total Transactions: ${reportData.summary.transactionCount}`, 20, 110);

    // Transactions table
    doc.setFontSize(16);
    doc.text('Recent Transactions', 20, 130);
    
    const transactionTableData = reportData.transactions.map(transaction => [
      transaction.date,
      transaction.category,
      transaction.type,
      `GH₵${transaction.amount.toLocaleString()}`,
      transaction.note
    ]);

    doc.autoTable({
      head: [['Date', 'Category', 'Type', 'Amount', 'Note']],
      body: transactionTableData,
      startY: 140,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [45, 212, 191] }
    });

    // Budget table
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFontSize(16);
    doc.text('Budget Overview', 20, finalY);
    
    const budgetTableData = reportData.budget.map(budget => [
      budget.category,
      `GH₵${budget.budgeted.toLocaleString()}`,
      `GH₵${budget.spent.toLocaleString()}`,
      `GH₵${budget.remaining.toLocaleString()}`,
      budget.status
    ]);

    doc.autoTable({
      head: [['Category', 'Budgeted', 'Spent', 'Remaining', 'Status']],
      body: budgetTableData,
      startY: finalY + 10,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [45, 212, 191] }
    });

    doc.save(`financial-report-${selectedPeriod}.pdf`);
  };

  // Export to Excel function
  const exportToExcel = () => {
    const workbook = XLSX.utils.book_new();
    
    // Summary sheet
    const summaryData = [
      ['Financial Summary', ''],
      ['Period', selectedPeriod],
      ['Generated', new Date().toLocaleDateString()],
      ['', ''],
      ['Total Income', reportData.summary.totalIncome],
      ['Total Expenses', reportData.summary.totalExpenses],
      ['Net Savings', reportData.summary.netSavings],
      ['Total Transactions', reportData.summary.transactionCount]
    ];
    const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

    // Transactions sheet
    const transactionSheet = XLSX.utils.json_to_sheet(reportData.transactions);
    XLSX.utils.book_append_sheet(workbook, transactionSheet, 'Transactions');

    // Budget sheet
    const budgetSheet = XLSX.utils.json_to_sheet(reportData.budget);
    XLSX.utils.book_append_sheet(workbook, budgetSheet, 'Budget');

    // Top categories sheet
    const categoriesSheet = XLSX.utils.json_to_sheet(reportData.summary.topCategories);
    XLSX.utils.book_append_sheet(workbook, categoriesSheet, 'Top Categories');

    XLSX.writeFile(workbook, `financial-report-${selectedPeriod}.xlsx`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header/>
      
      {/* Main content with proper spacing */}
      <div className="px-6 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">Generate and download comprehensive financial reports</p>
          </div>
          
          {/* Export Buttons */}
          <div className="flex gap-3">
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors"
            >
              <FileText size={18} />
              Export PDF
            </button>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors"
            >
              <FileSpreadsheet size={18} />
              Export Excel
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Report Period</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Report Type</label>
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="summary">Summary Report</option>
                <option value="detailed">Detailed Report</option>
                <option value="budget">Budget Report</option>
                <option value="trends">Trends Report</option>
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">GH₵{reportData.summary.totalIncome.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-teal-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">GH₵{reportData.summary.totalExpenses.toLocaleString()}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-red-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Savings</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">GH₵{reportData.summary.netSavings.toLocaleString()}</p>
              </div>
              <PieChart className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Transactions</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{reportData.summary.transactionCount}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Expense Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Expense Breakdown</h3>
            <div className="h-80">
              <Pie 
                data={expenseChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        color: textColor,
                        font: {
                          size: 12
                        }
                      }
                    },
                    tooltip: {
                      backgroundColor: isDarkMode ? '#374151' : '#ffffff',
                      titleColor: textColor,
                      bodyColor: textColor,
                      borderColor: gridColor,
                      borderWidth: 1
                    }
                  },
                }}
              />
            </div>
          </div>

          {/* Income vs Expenses Trend */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Monthly Trends</h3>
            <div className="h-80">
              <Line 
                data={trendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'top',
                      labels: {
                        color: textColor,
                        font: {
                          size: 12
                        }
                      }
                    },
                    tooltip: {
                      backgroundColor: isDarkMode ? '#374151' : '#ffffff',
                      titleColor: textColor,
                      bodyColor: textColor,
                      borderColor: gridColor,
                      borderWidth: 1
                    }
                  },
                  scales: {
                    x: {
                      ticks: {
                        color: textColor
                      },
                      grid: {
                        color: gridColor
                      }
                    },
                    y: {
                      beginAtZero: true,
                      ticks: {
                        color: textColor
                      },
                      grid: {
                        color: gridColor
                      }
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Data Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {reportData.transactions.slice(0, 5).map((transaction, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{transaction.date}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{transaction.category}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`font-medium ${
                          transaction.type === 'Income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          GH₵{transaction.amount.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Categories */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Top Expense Categories</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {reportData.summary.topCategories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full`} style={{
                        backgroundColor: expenseChartData.datasets[0].backgroundColor[index]
                      }}></div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{category.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">GH₵{category.amount.toLocaleString()}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{category.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
