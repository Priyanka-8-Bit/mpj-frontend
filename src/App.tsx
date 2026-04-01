import { useState } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">💰 SecureBank</h1>
          <p className="text-xl text-gray-600 mb-8">Your Secure Banking Portal</p>
          
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Welcome!</h2>
            <p className="text-gray-600 mb-6">
              This is your secure banking application.
            </p>
            
            <div className="space-y-2 text-left mb-6">
              <p className="text-sm text-gray-700">✅ React 19 + TypeScript</p>
              <p className="text-sm text-gray-700">✅ Tailwind CSS Styling</p>
              <p className="text-sm text-gray-700">✅ Vite Build Tool</p>
            </div>

            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Enter Dashboard →
            </button>
          </div>

          <p className="text-gray-600 mt-8 text-sm">
            If you see this page, the server is working! ✨
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
