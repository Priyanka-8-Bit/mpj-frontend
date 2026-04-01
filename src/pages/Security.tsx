import React, { useState } from 'react';
import { MainLayout, Card, Alert, Modal } from '../components';

interface SecurityAlert {
  id: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  timestamp: string;
  resolved: boolean;
  action?: string;
}

const Security: React.FC = () => {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([
    {
      id: '1',
      type: 'Unusual Login Attempt',
      severity: 'High',
      description: 'Login attempt from New York, USA at 10:15 PM. If this wasn\'t you, change your password immediately.',
      timestamp: '2024-03-28 22:15',
      resolved: false,
      action: 'Review & Secure',
    },
    {
      id: '2',
      type: 'Multiple Failed Login Attempts',
      severity: 'High',
      description: '5 failed login attempts detected from unknown device. Your account is temporarily locked.',
      timestamp: '2024-03-28 18:30',
      resolved: false,
      action: 'Unlock Account',
    },
    {
      id: '3',
      type: 'Large Transfer',
      severity: 'Medium',
      description: 'You transferred $5,000 to a new account. Please confirm this is legitimate.',
      timestamp: '2024-03-27 14:45',
      resolved: true,
    },
    {
      id: '4',
      type: 'Device Added',
      severity: 'Low',
      description: 'A new device was added to your account: iPhone 15 Pro (Apple).',
      timestamp: '2024-03-25 09:30',
      resolved: true,
    },
  ]);

  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleResolveAlert = (id: string) => {
    setAlerts(alerts.map(alert =>
      alert.id === id ? { ...alert, resolved: true } : alert
    ));
    setShowModal(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 border-red-300 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'Low':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'High':
        return '⚠️';
      case 'Medium':
        return '⚡';
      case 'Low':
        return 'ℹ️';
      default:
        return '📋';
    }
  };

  const unresolvedAlerts = alerts.filter(a => !a.resolved);

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Security & Fraud Detection</h1>
        <p className="text-gray-600">Monitor and manage your account security</p>
      </div>

      {/* Security Score */}
      <Card className="mb-8 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Security Score</h3>
            <p className="text-gray-600 text-sm">Your account is in good standing</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-4xl font-bold text-green-600">78</p>
              <p className="text-sm text-gray-600">out of 100</p>
            </div>
            <div className="relative w-24 h-24">
              <svg className="transform -rotate-90 w-24 h-24" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="8"
                  strokeDasharray={`${(78 / 100) * 345} 345`}
                  className="transition-all duration-500"
                />
              </svg>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Alerts */}
      {unresolvedAlerts.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Security Alerts ({unresolvedAlerts.length})</h2>
          <div className="space-y-4">
            {unresolvedAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`border-l-4 p-4 rounded-lg ${getSeverityColor(alert.severity)} flex items-start justify-between`}
              >
                <div className="flex gap-4 flex-1">
                  <span className="text-2xl flex-shrink-0">{getSeverityIcon(alert.severity)}</span>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{alert.type}</h4>
                    <p className="text-sm mb-2">{alert.description}</p>
                    <p className="text-xs opacity-75">{alert.timestamp}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedAlert(alert);
                    setShowModal(true);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap ml-4 transition-all ${
                    alert.severity === 'High'
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : alert.severity === 'Medium'
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {alert.action || 'Review'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card title="Two-Factor Authentication">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">Email OTP</p>
                <p className="text-sm text-gray-600">Receive OTP via email</p>
              </div>
              <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1">
                <div className="w-5 h-5 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">SMS OTP</p>
                <p className="text-sm text-gray-600">Receive OTP via SMS</p>
              </div>
              <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1">
                <div className="w-5 h-5 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Authenticator App</p>
                <p className="text-sm text-gray-600">Use Google Authenticator</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                Setup →
              </button>
            </div>
          </div>
        </Card>

        <Card title="Login Activity">
          <div className="space-y-3 text-sm">
            <div className="pb-3 border-b border-gray-200">
              <p className="font-medium text-gray-900">Current Session</p>
              <p className="text-gray-600">Chrome on Windows • 192.168.1.100</p>
              <p className="text-xs text-gray-500">Last active: Now</p>
            </div>

            <div className="pb-3 border-b border-gray-200">
              <p className="font-medium text-gray-900">iPhone 15 Pro</p>
              <p className="text-gray-600">Safari • Los Angeles, CA</p>
              <p className="text-xs text-gray-500">Last active: 2 hours ago</p>
            </div>

            <div>
              <p className="font-medium text-gray-900">iPad Air</p>
              <p className="text-gray-600">Safari • New York, NY</p>
              <p className="text-xs text-gray-500">Last active: 1 day ago</p>
            </div>

            <button className="text-blue-600 hover:text-blue-700 font-medium mt-4">
              View all devices →
            </button>
          </div>
        </Card>
      </div>

      {/* Security Recommendations */}
      <Card title="Security Recommendations">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <div>
              <p className="font-medium text-gray-900">Strong Password</p>
              <p className="text-sm text-green-600">Your password meets security standards</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <div>
              <p className="font-medium text-gray-900">2FA Enabled</p>
              <p className="text-sm text-green-600">Two-factor authentication is active</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-medium text-gray-900">Backup Codes</p>
              <p className="text-sm text-yellow-600">Consider generating backup codes</p>
              <button className="text-blue-600 hover:text-blue-700 text-sm mt-1">
                Generate now →
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div>
              <p className="font-medium text-gray-900">Security Checkup</p>
              <p className="text-sm text-blue-600">Last completed: March 15, 2024</p>
              <button className="text-blue-600 hover:text-blue-700 text-sm mt-1">
                Run checkup →
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Alert Details Modal */}
      <Modal
        isOpen={showModal}
        title={selectedAlert?.type || 'Security Alert'}
        onClose={() => setShowModal(false)}
        size="sm"
      >
        {selectedAlert && (
          <div className="space-y-4">
            <div className={`p-4 rounded-lg border-l-4 ${getSeverityColor(selectedAlert.severity)}`}>
              <p className="text-sm mb-2">{selectedAlert.description}</p>
              <p className="text-xs opacity-75">{selectedAlert.timestamp}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Recommended Actions:</h4>
              <ul className="text-sm text-blue-800 space-y-2 list-disc list-inside">
                <li>Review your recent account activity</li>
                <li>Change your password immediately</li>
                <li>Enable two-factor authentication</li>
                <li>Review connected devices and sessions</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary flex-1"
              >
                Close
              </button>
              <button
                onClick={() => handleResolveAlert(selectedAlert.id)}
                className="btn-primary flex-1"
              >
                Mark as Resolved
              </button>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
};

export default Security;
