import React, { useState } from "react";
import Header from "./Header";
import { useTheme } from "../hooks/useTheme";
import { Bar } from 'react-chartjs-2';

function Budget() {
  const { theme } = useTheme();
  
  // Determine if we're in dark mode
  const isDarkMode = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  // Chart text colors based on theme
  const textColor = isDarkMode ? '#ffffff' : '#374151';
  const gridColor = isDarkMode ? '#374151' : '#e5e7eb';
  
  const [budgets, setBudgets] = useState([
    {
      id: 1,
      category: "Housing",
      budgeted: 1500,
      spent: 1200,
      remaining: 300
    },
    {
      id: 2,
      category: "Food",
      budgeted: 800,
      spent: 650,
      remaining: 150
    },
    {
      id: 3,
      category: "Transportation",
      budgeted: 400,
      spent: 380,
      remaining: 20
    },
    {
      id: 4,
      category: "Entertainment",
      budgeted: 300,
      spent: 420,
      remaining: -120
    },
    {
      id: 5,
      category: "Utilities",
      budgeted: 250,
      spent: 180,
      remaining: 70
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    budgeted: ""
  });

  const totalBudgeted = budgets.reduce((sum, budget) => sum + budget.budgeted, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const totalRemaining = totalBudgeted - totalSpent;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBudget = {
      id: budgets.length + 1,
      category: formData.category,
      budgeted: parseFloat(formData.budgeted),
      spent: 0,
      remaining: parseFloat(formData.budgeted)
    };
    setBudgets([...budgets, newBudget]);
    setFormData({ category: "", budgeted: "" });
    setShowForm(false);
  };

  const chartData = {
    labels: budgets.map(budget => budget.category),
    datasets: [
      {
        label: 'Budgeted',
        data: budgets.map(budget => budget.budgeted),
        backgroundColor: 'rgba(45, 212, 191, 0.6)',
        borderColor: 'rgba(45, 212, 191, 1)',
        borderWidth: 1,
      },
      {
        label: 'Spent',
        data: budgets.map(budget => budget.spent),
        backgroundColor: 'rgba(239, 68, 68, 0.6)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1,
      }
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header/>
      
      {/* Main content with proper spacing */}
      <div className="px-6 py-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Budget</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-colors"
          >
            Add Budget
          </button>
        </div>

        {/* Budget Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-teal-500 dark:bg-teal-600 shadow-md rounded-xl p-8 h-40">
            <h2 className="text-white text-xl font-medium mb-2">Total Budgeted</h2>
            <p className="text-white text-4xl font-bold">GH₵{totalBudgeted.toLocaleString()}</p>
          </div>
          <div className="bg-red-500 dark:bg-red-600 shadow-md rounded-xl p-8 h-40">
            <h2 className="text-white text-xl font-medium mb-2">Total Spent</h2>
            <p className="text-white text-4xl font-bold">GH₵{totalSpent.toLocaleString()}</p>
          </div>
          <div className={`shadow-md rounded-xl p-8 h-40 ${totalRemaining >= 0 ? 'bg-green-500 dark:bg-green-600' : 'bg-orange-500 dark:bg-orange-600'}`}>
            <h2 className="text-white text-xl font-medium mb-2">Remaining</h2>
            <p className="text-white text-4xl font-bold">GH₵{totalRemaining.toLocaleString()}</p>
          </div>
        </div>

        {/* Budget Chart and Table Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Budget Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-900 dark:text-white">Budget vs Spending</h3>
            <div className="h-80">
              <Bar 
                data={chartData}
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

          {/* Budget Progress */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Budget Progress</h3>
            <div className="space-y-6">
              {budgets.map((budget) => {
                const percentage = (budget.spent / budget.budgeted) * 100;
                const isOverBudget = percentage > 100;
                
                return (
                  <div key={budget.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{budget.category}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        GH₵{budget.spent} / GH₵{budget.budgeted}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-300 ${
                          isOverBudget ? 'bg-red-500' : 'bg-teal-500'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className={`${isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
                        {percentage.toFixed(1)}% used
                      </span>
                      <span className={`font-medium ${
                        budget.remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        GH₵{Math.abs(budget.remaining)} {budget.remaining >= 0 ? 'left' : 'over'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Budget Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Budget Details</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Budgeted</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Spent</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Remaining</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {budgets.map((budget) => (
                  <tr key={budget.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{budget.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">GH₵{budget.budgeted.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">GH₵{budget.spent.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`font-medium ${
                        budget.remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        GH₵{budget.remaining.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        budget.remaining >= 0 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {budget.remaining >= 0 ? 'On Track' : 'Over Budget'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Budget Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add Budget</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="e.g., Groceries, Entertainment"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Budget Amount</label>
                  <input
                    type="number"
                    name="budgeted"
                    value={formData.budgeted}
                    onChange={handleInputChange}
                    step="0.01"
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="0.00"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-lg transition-colors"
                  >
                    Add Budget
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Budget;
