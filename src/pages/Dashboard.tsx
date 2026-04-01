import React from 'react';
import { MainLayout, Card, Alert } from '../components';
import { BankAccount, Transaction } from '../types/banking';

const Dashboard: React.FC = () => {
  // Mock data
  const account: BankAccount = {
    id: '1',
    userId: 'user1',
    accountNumber: '****5432',
    accountType: 'Savings',
    balance: 25500.75,
    createdAt: '2023-01-15',
    status: 'Active',
  };

  const recentTransactions: Transaction[] = [
    {
      id: '1',
      fromAccountId: '1',
      toAccountId: '2',
      type: 'Transfer',
      amount: 500,
      description: 'Transfer to John Doe',
      timestamp: '2024-03-28 14:30',
      status: 'Completed',
      transactionId: 'TXN001',
    },
    {
      id: '2',
      fromAccountId: '1',
      type: 'Deposit',
      amount: 2000,
      description: 'Salary Deposit',
      timestamp: '2024-03-27 09:00',
      status: 'Completed',
      transactionId: 'TXN002',
    },
    {
      id: '3',
      fromAccountId: '1',
      type: 'Withdrawal',
      amount: 100,
      description: 'ATM Withdrawal',
      timestamp: '2024-03-25 16:45',
      status: 'Completed',
      transactionId: 'TXN003',
    },
  ];

  const fraudAlerts = [
    {
      id: '1',
      type: 'Unusual Login Attempt',
      severity: 'High' as const,
      timestamp: '2024-03-28 10:15',
      description: 'Login attempt from new location: New York, USA',
    },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
        <p className="text-gray-600">Here's your financial overview</p>
      </div>

      {/* Alert Section */}
      {fraudAlerts.length > 0 && (
        <div className="mb-6">
          {fraudAlerts.map((alert) => (
            <div key={alert.id} className="mb-4">
              <Alert
                type="warning"
                title={alert.type}
                message={`${alert.description} at ${alert.timestamp}`}
              />
            </div>
          ))}
        </div>
      )}

      {/* Main Account Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Balance Card */}
        <div className="lg:col-span-2">
          <div className="card bg-gradient-to-br from-sky-500 to-blue-600 text-white">
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-2">Total Balance</p>
                <h2 className="text-4xl font-bold">
                  ${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <p className="text-xs text-blue-100">Active</p>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-blue-400 pt-6">
              <div>
                <p className="text-blue-100 text-xs mb-1">ACCOUNT NUMBER</p>
                <p className="text-lg font-mono font-semibold">{account.accountNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-xs mb-1">ACCOUNT TYPE</p>
                <p className="text-lg font-semibold">{account.accountType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div>
          <Card title="Quick Stats" className="h-full">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600">Monthly Deposits</span>
                <span className="font-bold text-green-600">+$4,500</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600">Monthly Withdrawals</span>
                <span className="font-bold text-red-600">-$1,200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Transfers</span>
                <span className="font-bold text-blue-600">$2,800</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <button className="card hover:shadow-lg transition-all flex flex-col items-center justify-center py-6 group">
          <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">💵</div>
          <span className="text-sm font-medium text-gray-700">Deposit</span>
        </button>
        <button className="card hover:shadow-lg transition-all flex flex-col items-center justify-center py-6 group">
          <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">💸</div>
          <span className="text-sm font-medium text-gray-700">Withdraw</span>
        </button>
        <button className="card hover:shadow-lg transition-all flex flex-col items-center justify-center py-6 group">
          <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">🔄</div>
          <span className="text-sm font-medium text-gray-700">Transfer</span>
        </button>
        <button className="card hover:shadow-lg transition-all flex flex-col items-center justify-center py-6 group">
          <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📊</div>
          <span className="text-sm font-medium text-gray-700">Analytics</span>
        </button>
      </div>

      {/* Recent Transactions */}
      <Card title="Recent Transactions" subtitle="Your latest banking activity">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Description</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="py-4 px-4 text-sm text-gray-900 font-medium">{transaction.description}</td>
                  <td className="py-4 px-4 text-sm">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.type === 'Deposit' ? 'bg-green-100 text-green-800' :
                      transaction.type === 'Withdrawal' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm font-semibold">
                    <span className={transaction.type === 'Withdrawal' ? 'text-red-600' : 'text-green-600'}>
                      {transaction.type === 'Withdrawal' ? '-' : '+'}${transaction.amount.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">{transaction.timestamp}</td>
                  <td className="py-4 px-4 text-sm">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ✓ {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-center">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View all transactions →
          </button>
        </div>
      </Card>
    </MainLayout>
  );
};

export default Dashboard;
