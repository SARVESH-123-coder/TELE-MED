import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Stethoscope } from 'lucide-react';

export default function Login({ setUser }) {
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('aadhaar');
  const [error, setError] = useState('');
  const [tempUser, setTempUser] = useState(null);
  const navigate = useNavigate();

  const handleAadhaarSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const { data } = await api.post('/auth/login', { aadhaar });
      setTempUser(data.user);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await api.post('/auth/verify-otp', { otp });
      localStorage.setItem('user', JSON.stringify(tempUser));
      setUser(tempUser);
      navigate(`/${tempUser.role}`);
    } catch (err) {
      setError('Invalid OTP. Use 123456');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <Stethoscope className="w-12 h-12 text-ice-600" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 text-navy-800 dark:text-ice-100">
          NABHA TELE
        </h1>
        <p className="text-center text-navy-600 dark:text-navy-300 mb-8">
          Rural Healthcare Platform
        </p>

        {step === 'aadhaar' ? (
          <form onSubmit={handleAadhaarSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                Aadhaar Number
              </label>
              <input
                type="text"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value)}
                maxLength={12}
                placeholder="Enter 12-digit Aadhaar"
                className="glass-input w-full"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="glass-button w-full">
              Continue
            </button>
            <div className="mt-4 p-3 bg-ice-100 dark:bg-navy-700 rounded-lg text-sm">
              <p className="font-semibold mb-1">Demo Accounts:</p>
              <p>Patient: 111111111111</p>
              <p>Doctor: 222222222222</p>
              <p>Pharmacist: 333333333333</p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                placeholder="Enter OTP (123456)"
                className="glass-input w-full"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="glass-button w-full">
              Verify & Login
            </button>
            <button
              type="button"
              onClick={() => setStep('aadhaar')}
              className="w-full text-ice-600 dark:text-ice-400 text-sm"
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
