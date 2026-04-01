import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Security from './pages/Security';
import './App.css';

type Page = 'login' | 'dashboard' | 'transactions' | 'analytics' | 'security';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const renderPage = () => {
    if (!isAuthenticated && currentPage !== 'login') {
      return <Login />;
    }

    switch (currentPage) {
      case 'login':
        return <Login />;
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'analytics':
        return <Analytics />;
      case 'security':
        return <Security />;
      default:
        return <Login />;
    }
  };

  // Update navigation links to work with the current state
  // This is a simple implementation - in a real app, you'd use React Router

  return (
    <div className="app-container">
      {renderPage()}
      
      {/* Navigation Footer for Demo - shows available pages */}
      {isAuthenticated && (
        <div className="fixed bottom-6 left-6 z-40">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 space-y-2">
            <p className="text-xs font-semibold text-gray-600 px-2 mb-3">Demo Navigation</p>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                currentPage === 'dashboard'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('transactions')}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                currentPage === 'transactions'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Transactions
            </button>
            <button
              onClick={() => setCurrentPage('analytics')}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                currentPage === 'analytics'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setCurrentPage('security')}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                currentPage === 'security'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Security
            </button>
            <hr className="my-2" />
            <button
              onClick={() => {
                setIsAuthenticated(!isAuthenticated);
                setCurrentPage(isAuthenticated ? 'login' : 'dashboard');
              }}
              className="block w-full text-left px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-all"
            >
              {isAuthenticated ? 'Logout' : 'Login (Simulate)'}
            </button>
          </div>
        </div>
      )}

      {/* Simulate login for demo - click the button or enter credentials */}
      {!isAuthenticated && currentPage === 'login' && (
        <div className="fixed top-6 right-6 bg-white rounded-lg shadow-lg p-4 border border-blue-200 z-40 max-w-xs">
          <p className="text-sm text-gray-700 mb-3">
            👋 Welcome! For demo, you can:
          </p>
          <button
            onClick={() => {
              setIsAuthenticated(true);
              setCurrentPage('dashboard');
            }}
            className="btn-primary w-full text-sm"
          >
            Enter as Demo User
          </button>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Use any email & password in the form, then verify OTP
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
