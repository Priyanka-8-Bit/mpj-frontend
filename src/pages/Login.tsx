import React, { useState } from 'react';
import { FormInput, Alert, Modal } from '../components';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    // Simulate OTP sending
    setShowOtpModal(true);
    setError('');
    setSuccessMessage('OTP sent to your registered email');
  };

  const handleOtpVerification = () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setSuccessMessage('Login successful! Redirecting to dashboard...');
    setShowOtpModal(false);
    // In a real app, this would redirect to the dashboard
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-4xl">💰</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent mb-2">
            SecureBank
          </h1>
          <p className="text-gray-600">Your trusted banking partner</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          {/* Status Messages */}
          {error && (
            <div className="mb-6">
              <Alert type="error" message={error} onClose={() => setError('')} />
            </div>
          )}

          {successMessage && (
            <div className="mb-6">
              <Alert type="success" message={successMessage} />
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Welcome Back</h2>

            <FormInput
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon="✉"
            />

            <FormInput
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon="🔒"
            />

            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="btn-primary w-full mb-4"
            >
              Sign In
            </button>
          </form>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-600">or</span>
            </div>
          </div>

          <button className="w-full btn-secondary mb-6">
            <span>🔐</span>
            Sign in with Biometric
          </button>

          <p className="text-center text-gray-600">
            Don't have an account?{' '}
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign up
            </a>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          🔒 Your data is encrypted and secure
        </p>
      </div>

      {/* OTP Modal */}
      <Modal
        isOpen={showOtpModal}
        title="Enter OTP"
        onClose={() => setShowOtpModal(false)}
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          We've sent a 6-digit OTP to your registered email. Please enter it below.
        </p>

        <div className="mb-6">
          <label className="input-label">One-Time Password</label>
          <input
            type="text"
            maxLength={6}
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            className="input-field text-center text-2xl tracking-widest"
          />
          <p className="text-xs text-gray-500 mt-2">Enter the 6-digit code</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setShowOtpModal(false)}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleOtpVerification}
            className="btn-primary flex-1"
          >
            Verify OTP
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-4">
          Didn't receive OTP?{' '}
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Resend
          </button>
        </p>
      </Modal>
    </div>
  );
};

export default Login;
