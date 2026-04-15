import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Stethoscope, User, Briefcase } from 'lucide-react';

export default function Login({ setUser }) {
  const [loginType, setLoginType] = useState('patient'); // 'patient' or 'staff'
  const [aadhaar, setAadhaar] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('login'); // 'login' or 'otp'
  const [error, setError] = useState('');
  const [tempUser, setTempUser] = useState(null);
  const navigate = useNavigate();

  const handlePatientLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const { data } = await api.post('/auth/login/patient', { aadhaar });
      setTempUser(data.user);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  const handleStaffLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const { data } = await api.post('/auth/login/staff', { email, password });
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate(`/${data.user.role}`);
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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20">
      <div className="glass-card p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <Stethoscope className="w-12 h-12 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 gradient-text">
          TELE-MED
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Rural Healthcare Platform
        </p>

        {step === 'login' && (
          <>
            {/* Login Type Selector */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setLoginType('patient')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${
                  loginType === 'patient'
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200'
                }`}
              >
                <User className="w-5 h-5" />
                <span>Patient</span>
              </button>
              <button
                onClick={() => setLoginType('staff')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${
                  loginType === 'staff'
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200'
                }`}
              >
                <Briefcase className="w-5 h-5" />
                <span>Staff</span>
              </button>
            </div>

            {loginType === 'patient' ? (
              <form onSubmit={handlePatientLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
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
                <div className="mt-4 p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-sm">
                  <p className="font-semibold mb-1 text-gray-800 dark:text-gray-200">Demo Patient Aadhaar:</p>
                  <p className="text-gray-700 dark:text-gray-300">123456789012 - Rajesh Kumar</p>
                  <p className="text-gray-700 dark:text-gray-300">234567890123 - Sunita Devi</p>
                  <p className="text-gray-700 dark:text-gray-300">345678901234 - Harpreet Singh</p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleStaffLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="glass-input w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="glass-input w-full"
                    required
                  />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button type="submit" className="glass-button w-full">
                  Login
                </button>
                <div className="mt-4 p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-sm">
                  <p className="font-semibold mb-1 text-gray-800 dark:text-gray-200">Demo Accounts:</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300">Doctor: priya.singh@nabha.health / doctor123</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300">Pharmacist: amit.pharmacy@nabha.health / pharma123</p>
                </div>
              </form>
            )}
          </>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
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
              onClick={() => setStep('login')}
              className="w-full text-purple-600 dark:text-purple-400 text-sm"
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
