import React, { useState } from "react";
import Header from "./Header";
import { Bell, Check, X, AlertCircle, TrendingUp, CreditCard, Calendar, Settings, Filter, Search } from 'lucide-react';

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'transaction',
      title: 'New Transaction Added',
      message: 'Grocery shopping expense of GH₵450 has been recorded',
      time: '5 minutes ago',
      read: false,
      icon: CreditCard,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      type: 'budget',
      title: 'Budget Alert',
      message: 'You have exceeded your Entertainment budget by GH₵200',
      time: '2 hours ago',
      read: false,
      icon: AlertCircle,
      color: 'bg-red-500'
    },
    {
      id: 3,
      type: 'goal',
      title: 'Savings Goal Progress',
      message: 'You are 75% towards your vacation savings goal!',
      time: '1 day ago',
      read: true,
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      id: 4,
      type: 'reminder',
      title: 'Bill Reminder',
      message: 'Electricity bill of GH₵180 is due tomorrow',
      time: '1 day ago',
      read: false,
      icon: Calendar,
      color: 'bg-yellow-500'
    },
    {
      id: 5,
      type: 'security',
      title: 'Login from New Device',
      message: 'New login detected from Chrome on Windows',
      time: '2 days ago',
      read: true,
      icon: AlertCircle,
      color: 'bg-orange-500'
    },
    {
      id: 6,
      type: 'transaction',
      title: 'Income Added',
      message: 'Salary of GH₵5,000 has been recorded',
      time: '3 days ago',
      read: true,
      icon: CreditCard,
      color: 'bg-green-500'
    },
    {
      id: 7,
      type: 'budget',
      title: 'Monthly Budget Reset',
      message: 'Your budget for February has been reset',
      time: '1 week ago',
      read: true,
      icon: Calendar,
      color: 'bg-blue-500'
    }
  ]);

  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesFilter = filterType === 'all' || notification.type === filterType;
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const notificationTypes = [
    { value: 'all', label: 'All Notifications', count: notifications.length },
    { value: 'transaction', label: 'Transactions', count: notifications.filter(n => n.type === 'transaction').length },
    { value: 'budget', label: 'Budget Alerts', count: notifications.filter(n => n.type === 'budget').length },
    { value: 'goal', label: 'Goals', count: notifications.filter(n => n.type === 'goal').length },
    { value: 'reminder', label: 'Reminders', count: notifications.filter(n => n.type === 'reminder').length },
    { value: 'security', label: 'Security', count: notifications.filter(n => n.type === 'security').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header/>
      
      {/* Main content with proper spacing */}
      <div className="px-6 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Notifications</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All notifications are read'}
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors"
              disabled={unreadCount === 0}
            >
              <Check size={18} />
              Mark All Read
            </button>
            <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium transition-colors">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search notifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Filter Types */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <Filter size={16} />
                  Filter by Type
                </h3>
                <div className="space-y-2">
                  {notificationTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setFilterType(type.value)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-left rounded-lg transition-colors ${
                        filterType === type.value
                          ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 border-l-4 border-teal-500'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="text-sm">{type.label}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        filterType === type.value
                          ? 'bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      }`}>
                        {type.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Notifications List */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
              {filteredNotifications.length === 0 ? (
                <div className="p-12 text-center">
                  <Bell className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications found</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {searchTerm ? 'Try adjusting your search terms' : 'You\'re all caught up!'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredNotifications.map((notification) => {
                    const Icon = notification.icon;
                    return (
                      <div
                        key={notification.id}
                        className={`p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                          !notification.read ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500' : ''
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className={`flex-shrink-0 w-10 h-10 ${notification.color} rounded-full flex items-center justify-center`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className={`text-sm font-medium ${
                                  !notification.read ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'
                                }`}>
                                  {notification.title}
                                  {!notification.read && (
                                    <span className="ml-2 inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                                  )}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                                  {notification.time}
                                </p>
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-2 ml-4">
                                {!notification.read && (
                                  <button
                                    onClick={() => markAsRead(notification.id)}
                                    className="p-1 text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                                    title="Mark as read"
                                  >
                                    <Check size={16} />
                                  </button>
                                )}
                                <button
                                  onClick={() => deleteNotification(notification.id)}
                                  className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                  title="Delete"
                                >
                                  <X size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Load More Button */}
            {filteredNotifications.length > 0 && (
              <div className="mt-6 text-center">
                <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg font-medium transition-colors">
                  Load More Notifications
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
