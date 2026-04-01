import React, { useState } from 'react';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-700 font-bold text-lg">💰</span>
            </div>
            <h1 className="text-2xl font-bold">SecureBank</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Dashboard
            </a>
            <a href="#" className="hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Accounts
            </a>
            <a href="#" className="hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Transactions
            </a>
            <a href="#" className="hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Analytics
            </a>
            <button className="bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
              Sign Out
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#" className="block hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Dashboard
            </a>
            <a href="#" className="block hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Accounts
            </a>
            <a href="#" className="block hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Transactions
            </a>
            <a href="#" className="block hover:bg-blue-600 px-3 py-2 rounded-lg transition">
              Analytics
            </a>
            <button className="w-full bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
