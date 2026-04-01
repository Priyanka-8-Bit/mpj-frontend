export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface BankAccount {
  id: string;
  userId: string;
  accountNumber: string;
  accountType: 'Savings' | 'Checking' | 'Business';
  balance: number;
  createdAt: string;
  status: 'Active' | 'Frozen' | 'Closed';
}

export interface Transaction {
  id: string;
  fromAccountId: string;
  toAccountId?: string;
  type: 'Deposit' | 'Withdrawal' | 'Transfer';
  amount: number;
  description: string;
  timestamp: string;
  status: 'Completed' | 'Pending' | 'Failed';
  transactionId: string;
}

export interface FraudAlert {
  id: string;
  userId: string;
  alertType: 'multiple_transactions' | 'large_transfer' | 'unusual_location' | 'failed_attempts';
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  timestamp: string;
  resolved: boolean;
}

export interface AnalyticsData {
  period: string;
  totalDeposits: number;
  totalWithdrawals: number;
  totalTransfers: number;
  averageTransactionAmount: number;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
