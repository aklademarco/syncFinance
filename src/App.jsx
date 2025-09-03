import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/dashboard';
import TransactionForm from './components/TransactionForm';
import Budget from './components/Budget';
import Reports from './components/Reports';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Donate from './components/Donate';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Routes>
        {/* Default route redirects to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Transaction route */}
        <Route path="/transactions" element={<TransactionForm />} />
        
        {/* Budget route */}
        <Route path="/budget" element={<Budget />} />
        
        {/* Reports route */}
        <Route path="/reports" element={<Reports />} />
        
        {/* Profile route */}
        <Route path="/profile" element={<Profile />} />
        
        {/* Notifications route */}
        <Route path="/notifications" element={<Notifications />} />
        
        {/* Donate route */}
        <Route path="/donate" element={<Donate />} />
        
        {/* Catch all route - redirect to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  );
}

export default App;
