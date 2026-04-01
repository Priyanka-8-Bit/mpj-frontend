import React, { useState } from 'react';
import { MainLayout, Card } from '../components';

const Analytics: React.FC = () => {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

  const analyticsData = {
    week: {
      deposits: 2500,
      withdrawals: 1200,
      transfers: 800,
      averageTransaction: 450,
    },
    month: {
      deposits: 12500,
      withdrawals: 6200,
      transfers: 4800,
      averageTransaction: 623,
    },
    year: {
      deposits: 156000,
      withdrawals: 78400,
      transfers: 56800,
      averageTransaction: 542,
    },
  };

  const monthlyData = [
    { month: 'Jan', deposits: 8500, withdrawals: 3200, transfers: 2100 },
    { month: 'Feb', deposits: 9200, withdrawals: 4100, transfers: 2800 },
    { month: 'Mar', deposits: 12500, withdrawals: 6200, transfers: 4800 },
    { month: 'Apr', deposits: 11800, withdrawals: 5900, transfers: 3600 },
    { month: 'May', deposits: 13200, withdrawals: 6800, transfers: 5200 },
    { month: 'Jun', deposits: 14100, withdrawals: 7300, transfers: 6100 },
  ];

  const topCategories = [
    { name: 'Groceries', amount: 2400, percentage: 28 },
    { name: 'Utilities', amount: 1800, percentage: 21 },
    { name: 'Entertainment', amount: 1200, percentage: 14 },
    { name: 'Transport', amount: 960, percentage: 11 },
    { name: 'Others', amount: 2240, percentage: 26 },
  ];

  const maxAmount = Math.max(...monthlyData.map(d => d.deposits + d.withdrawals + d.transfers));

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Insights</h1>
        <p className="text-gray-600">Understand your spending patterns and financial behavior</p>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2 mb-8">
        {(['week', 'month', 'year'] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              period === p
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-500'
            }`}
          >
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">💵</div>
            <p className="text-gray-600 text-sm mb-2">Total Deposits</p>
            <p className="text-2xl font-bold text-green-600">
              ${analyticsData[period].deposits.toLocaleString()}
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">💸</div>
            <p className="text-gray-600 text-sm mb-2">Total Withdrawals</p>
            <p className="text-2xl font-bold text-red-600">
              -${analyticsData[period].withdrawals.toLocaleString()}
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">🔄</div>
            <p className="text-gray-600 text-sm mb-2">Total Transfers</p>
            <p className="text-2xl font-bold text-blue-600">
              ${analyticsData[period].transfers.toLocaleString()}
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-600 text-sm mb-2">Avg Transaction</p>
            <p className="text-2xl font-bold text-gray-900">
              ${analyticsData[period].averageTransaction}
            </p>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Trend */}
        <Card title="Monthly Trend">
          <div className="space-y-4">
            {monthlyData.map((data, index) => {
              const total = data.deposits + data.withdrawals + data.transfers;
              const percentage = (total / maxAmount) * 100;
              
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{data.month}</span>
                    <span className="text-sm text-gray-600">${total.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-sky-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Spending by Category */}
        <Card title="Spending by Category">
          <div className="space-y-4">
            {topCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{category.name}</span>
                    <span className="text-sm font-semibold text-gray-900">${category.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === 0 ? 'bg-red-500' :
                        index === 1 ? 'bg-orange-500' :
                        index === 2 ? 'bg-yellow-500' :
                        index === 3 ? 'bg-green-500' :
                        'bg-blue-500'
                      }`}
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{category.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Key Insights">
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2 pb-3 border-b border-gray-200">
              <span className="text-2xl">💡</span>
              <div>
                <p className="font-medium text-gray-900">Peak Spending Day</p>
                <p className="text-gray-600">Thursday is your busiest transaction day</p>
              </div>
            </div>
            <div className="flex items-start gap-2 pb-3 border-b border-gray-200">
              <span className="text-2xl">📈</span>
              <div>
                <p className="font-medium text-gray-900">Budget Alert</p>
                <p className="text-gray-600">You've spent 72% of your monthly budget</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">🎯</span>
              <div>
                <p className="font-medium text-gray-900">Saving Goal</p>
                <p className="text-gray-600">You're on track to save $2,500 this month</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Recommendations">
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2 pb-3 border-b border-gray-200">
              <span className="text-2xl">🛒</span>
              <div>
                <p className="font-medium text-gray-900">Reduce Shopping Expenses</p>
                <p className="text-gray-600">Could save $500/month by cutting back</p>
              </div>
            </div>
            <div className="flex items-start gap-2 pb-3 border-b border-gray-200">
              <span className="text-2xl">💰</span>
              <div>
                <p className="font-medium text-gray-900">Increase Savings</p>
                <p className="text-gray-600">Consider setting up automatic transfers</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">📊</span>
              <div>
                <p className="font-medium text-gray-900">Review Subscriptions</p>
                <p className="text-gray-600">Unused subscriptions cost you $120/month</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Analytics;
