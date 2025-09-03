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
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const { theme } = useTheme();
  
  // Determine if we're in dark mode
  const isDarkMode = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  // Chart text colors based on theme
  const textColor = isDarkMode ? '#ffffff' : '#374151';
  const gridColor = isDarkMode ? '#374151' : '#e5e7eb';
  
  const [expenses] = useState([
    { category: "Housing", amount: 5000 },
    { category: "Entertainment", amount: 3000 },
    { category: "Utilities", amount: 2500 },
    { category: "Transportation", amount: 4000 },
    { category: "Food", amount: 5500 },
  ]);

  // Income vs Expenses data for the last 6 months
  const monthlyData = {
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
      },
    ],
  };
  
  // Calculate dynamic totals
  const totalIncome = 50000;
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = totalIncome - totalExpenses;
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header/>
      
      {/* Main content with proper spacing */}
      <div className="px-6 py-8">
        <div className="text-4xl font-bold mb-8 flex justify-center">
          <h1 className="text-gray-900 dark:text-white">Welcome <span className="text-teal-500 dark:text-teal-400">Aklade Bismark Marco</span></h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-teal-500 dark:bg-teal-600 shadow-md rounded-xl p-8 h-40">
                <h2 className="text-white text-xl font-medium mb-2">Income</h2>
                <p className="text-white text-4xl font-bold">GH₵{totalIncome.toLocaleString()}</p>
            </div>
            <div className="bg-red-500 dark:bg-red-600 shadow-md rounded-xl p-8 h-40">
                <h2 className="text-white text-xl font-medium mb-2">Expenses</h2>
                <p className="text-white text-4xl font-bold">GH₵{totalExpenses.toLocaleString()}</p>
            </div>
            <div className="bg-yellow-500 dark:bg-yellow-600 shadow-md rounded-xl p-8 h-40">
                <h2 className="text-white text-xl font-medium mb-2">Balance</h2>
                <p className="text-white text-4xl font-bold">GH₵{balance.toLocaleString()}</p>
            </div>
        </div>


        {/* Charts Grid - Horizontal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Expenses by Category Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-900 dark:text-white">Expenses by Category</h3>
            <div className="w-full h-96">
              <Bar 
                data={{
                  labels: expenses.map(expense => expense.category),
                  datasets: [
                    {
                      label: 'Amount (GHC)',
                      data: expenses.map(expense => expense.amount),
                      backgroundColor: [
                        'rgba(45, 212, 191, 0.6)',
                        'rgba(239, 68, 68, 0.6)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(251, 191, 36, 0.6)',
                        'rgba(139, 92, 246, 0.6)',
                        'rgba(34, 197, 94, 0.6)',
                      ],
                      borderColor: [
                        'rgba(45, 212, 191, 1)',
                        'rgba(239, 68, 68, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(251, 191, 36, 1)',
                        'rgba(139, 92, 246, 1)',
                        'rgba(34, 197, 94, 1)',
                      ],
                      borderWidth: 1,
                    },
                  ],
                }}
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
                    title: {
                      display: false,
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
                    y: {
                      beginAtZero: true,
                      title: {
                        display: true,
                        text: 'Amount (GHC)',
                        color: textColor
                      },
                      ticks: {
                        color: textColor
                      },
                      grid: {
                        color: gridColor
                      }
                    },
                    x: {
                      title: {
                        display: true,
                        text: 'Category',
                        color: textColor
                      },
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

          {/* Income vs Expenses Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-900 dark:text-white">Income vs Expenses</h3>
            <div className="w-full h-96">
              <Line 
                data={monthlyData}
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
                    title: {
                      display: false,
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
                    y: {
                      beginAtZero: true,
                      title: {
                        display: true,
                        text: 'Amount (GHC)',
                        color: textColor
                      },
                      ticks: {
                        color: textColor
                      },
                      grid: {
                        color: gridColor
                      }
                    },
                    x: {
                      title: {
                        display: true,
                        text: 'Month',
                        color: textColor
                      },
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
      </div>
    </div>
  );
}
export default Dashboard