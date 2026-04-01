import React, { useState } from 'react';
import { MainLayout, Card, FormInput, Alert, Modal } from '../components';

const Transactions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'transfer'>('deposit');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  // Deposit Form
  const [depositAmount, setDepositAmount] = useState('');
  const [depositDescription, setDepositDescription] = useState('');

  // Withdrawal Form
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawReason, setWithdrawReason] = useState('');

  // Transfer Form
  const [transferAmount, setTransferAmount] = useState('');
  const [recipientAccount, setRecipientAccount] = useState('');
  const [transferDescription, setTransferDescription] = useState('');

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    setShowConfirmation(true);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    setShowConfirmation(true);
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || parseFloat(transferAmount) <= 0 || !recipientAccount) {
      setError('Please fill in all required fields');
      return;
    }
    setShowConfirmation(true);
  };

  const confirmTransaction = () => {
    setShowConfirmation(false);
    setSuccessMessage(
      activeTab === 'deposit'
        ? `Successfully deposited $${depositAmount}`
        : activeTab === 'withdraw'
        ? `Successfully withdrew $${withdrawAmount}`
        : `Successfully transferred $${transferAmount}`
    );
    
    // Reset forms
    setDepositAmount('');
    setDepositDescription('');
    setWithdrawAmount('');
    setWithdrawReason('');
    setTransferAmount('');
    setRecipientAccount('');
    setTransferDescription('');
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Transactions</h1>
        <p className="text-gray-600">Manage your deposits, withdrawals, and transfers</p>
      </div>

      {successMessage && (
        <div className="mb-6">
          <Alert type="success" message={successMessage} onClose={() => setSuccessMessage('')} />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction Form */}
        <div className="lg:col-span-2">
          <Card>
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 -mx-6 px-6">
              <button
                onClick={() => {
                  setActiveTab('deposit');
                  setError('');
                }}
                className={`py-3 px-4 border-b-2 font-medium transition-colors ${
                  activeTab === 'deposit'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                💵 Deposit
              </button>
              <button
                onClick={() => {
                  setActiveTab('withdraw');
                  setError('');
                }}
                className={`py-3 px-4 border-b-2 font-medium transition-colors ${
                  activeTab === 'withdraw'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                💸 Withdraw
              </button>
              <button
                onClick={() => {
                  setActiveTab('transfer');
                  setError('');
                }}
                className={`py-3 px-4 border-b-2 font-medium transition-colors ${
                  activeTab === 'transfer'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                🔄 Transfer
              </button>
            </div>

            {error && (
              <div className="mb-6">
                <Alert type="error" message={error} onClose={() => setError('')} />
              </div>
            )}

            {/* Deposit Form */}
            {activeTab === 'deposit' && (
              <form onSubmit={handleDeposit}>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Make a Deposit</h3>
                
                <FormInput
                  label="Deposit Amount"
                  type="number"
                  placeholder="0.00"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  required
                  icon="💰"
                />

                <div className="mb-4">
                  <label className="input-label">Deposit Method</label>
                  <select className="input-field">
                    <option>Bank Transfer</option>
                    <option>Check Deposit</option>
                    <option>Cash Deposit</option>
                    <option>Mobile Check Deposit</option>
                  </select>
                </div>

                <FormInput
                  label="Description (Optional)"
                  type="text"
                  placeholder="e.g., Monthly savings"
                  value={depositDescription}
                  onChange={(e) => setDepositDescription(e.target.value)}
                  icon="📝"
                />

                <button type="submit" className="btn-primary w-full">
                  Proceed to Deposit
                </button>
              </form>
            )}

            {/* Withdrawal Form */}
            {activeTab === 'withdraw' && (
              <form onSubmit={handleWithdraw}>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Withdraw Funds</h3>

                <FormInput
                  label="Withdrawal Amount"
                  type="number"
                  placeholder="0.00"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  required
                  icon="💸"
                />

                <div className="mb-4">
                  <label className="input-label">Withdrawal Method</label>
                  <select className="input-field">
                    <option>ATM Withdrawal</option>
                    <option>Bank Teller</option>
                    <option>Cashier's Check</option>
                    <option>Wire Transfer</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="input-label">Reason for Withdrawal</label>
                  <select
                    className="input-field"
                    value={withdrawReason}
                    onChange={(e) => setWithdrawReason(e.target.value)}
                  >
                    <option value="">Select a reason</option>
                    <option value="daily">Daily Needs</option>
                    <option value="bills">Pay Bills</option>
                    <option value="investment">Investment</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Proceed to Withdrawal
                </button>
              </form>
            )}

            {/* Transfer Form */}
            {activeTab === 'transfer' && (
              <form onSubmit={handleTransfer}>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Transfer Money</h3>

                <FormInput
                  label="Transfer Amount"
                  type="number"
                  placeholder="0.00"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  required
                  icon="💰"
                />

                <FormInput
                  label="Recipient Account Number"
                  type="text"
                  placeholder="Enter account number"
                  value={recipientAccount}
                  onChange={(e) => setRecipientAccount(e.target.value)}
                  required
                  icon="👤"
                />

                <div className="mb-4">
                  <label className="input-label">Recipient Name</label>
                  <input
                    type="text"
                    placeholder="Auto-populated"
                    disabled
                    className="input-field bg-gray-50 cursor-not-allowed"
                  />
                </div>

                <FormInput
                  label="Description/Reference"
                  type="text"
                  placeholder="e.g., Payment for services"
                  value={transferDescription}
                  onChange={(e) => setTransferDescription(e.target.value)}
                  icon="📝"
                />

                <button type="submit" className="btn-primary w-full">
                  Proceed to Transfer
                </button>
              </form>
            )}
          </Card>
        </div>

        {/* Info Cards */}
        <div className="space-y-4">
          <Card title="Transaction Limits">
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Daily Limit</p>
                <p className="text-lg font-semibold text-gray-900">$10,000</p>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-gray-600">Today's Used</p>
                <p className="text-lg font-semibold text-gray-900">$2,500</p>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-gray-600">Remaining</p>
                <p className="text-lg font-semibold text-green-600">$7,500</p>
              </div>
            </div>
          </Card>

          <Card title="Security Tips">
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-2">
                <span>🔒</span>
                <span>Always verify recipient details</span>
              </li>
              <li className="flex gap-2">
                <span>🔔</span>
                <span>Confirm OTP before transactions</span>
              </li>
              <li className="flex gap-2">
                <span>📱</span>
                <span>Enable push notifications</span>
              </li>
              <li className="flex gap-2">
                <span>⏰</span>
                <span>Avoid public WiFi for banking</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmation}
        title="Confirm Transaction"
        onClose={() => setShowConfirmation(false)}
        size="sm"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 mb-2">
              {activeTab === 'deposit'
                ? `You are about to deposit $${depositAmount}`
                : activeTab === 'withdraw'
                ? `You are about to withdraw $${withdrawAmount}`
                : `You are about to transfer $${transferAmount} to ${recipientAccount}`}
            </p>
            <p className="text-xs text-gray-600">Please review the details before confirming.</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowConfirmation(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={confirmTransaction}
              className="btn-primary flex-1"
            >
              Confirm
            </button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default Transactions;
