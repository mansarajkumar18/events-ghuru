import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { X, Lock, Mail, User, Phone, CheckCircle, ShieldAlert } from 'lucide-react';

const AuthModal = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    login,
    register,
    tempEmail,
    setTempEmail,
  } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Countdown for OTP
  useEffect(() => {
    let interval = null;
    if (authModalTab === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else if (timer === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [authModalTab, timer]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (authModalTab === 'login') {
      if (!email || !password) {
        setError('Please fill in all fields.');
        return;
      }
      login(email, password);
    } else if (authModalTab === 'register') {
      if (!name || !email || !phone || !password) {
        setError('Please fill in all fields.');
        return;
      }
      register(name, email, phone, password);
    } else if (authModalTab === 'forgot') {
      if (!email) {
        setError('Please enter your email.');
        return;
      }
      setTempEmail(email);
      setAuthModalTab('otp');
      setTimer(30);
      setSuccess('OTP verification code sent successfully.');
    } else if (authModalTab === 'otp') {
      const otpCode = otp.join('');
      if (otpCode.length < 4) {
        setError('Please enter the complete 4-digit code.');
        return;
      }
      // Simulate verification
      setSuccess('Verification Successful!');
      setTimeout(() => {
        login(tempEmail || 'otp_user@eventsghuru.com', 'dummy');
      }, 1000);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    // Focus next input
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleResendOtp = () => {
    setTimer(30);
    setError('');
    setSuccess('New OTP verification code sent!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md overflow-hidden bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 animate-slide-up">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <h2 className="text-lg font-bold font-display text-slate-800 dark:text-slate-100">
            {authModalTab === 'login' && 'Welcome Back'}
            {authModalTab === 'register' && 'Create Account'}
            {authModalTab === 'forgot' && 'Reset Password'}
            {authModalTab === 'otp' && 'Verify OTP'}
          </h2>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl text-red-600 dark:text-red-400 text-sm animate-fade-in">
              <ShieldAlert size={18} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl text-emerald-600 dark:text-emerald-400 text-sm animate-fade-in">
              <CheckCircle size={18} className="shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {/* Tab buttons for login/register */}
          {(authModalTab === 'login' || authModalTab === 'register') && (
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-4">
              <button
                type="button"
                onClick={() => { setAuthModalTab('login'); setError(''); }}
                className={`w-1/2 py-2 text-sm font-semibold rounded-lg transition ${
                  authModalTab === 'login'
                    ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-800 dark:text-white'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => { setAuthModalTab('register'); setError(''); }}
                className={`w-1/2 py-2 text-sm font-semibold rounded-lg transition ${
                  authModalTab === 'register'
                    ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-800 dark:text-white'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Register
              </button>
            </div>
          )}

          {authModalTab === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange text-slate-800 dark:text-slate-100 transition"
                />
              </div>
            </div>
          )}

          {authModalTab !== 'otp' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange text-slate-800 dark:text-slate-100 transition"
                />
              </div>
            </div>
          )}

          {authModalTab === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange text-slate-800 dark:text-slate-100 transition"
                />
              </div>
            </div>
          )}

          {(authModalTab === 'login' || authModalTab === 'register') && (
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Password</label>
                {authModalTab === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('forgot')}
                    className="text-xs font-semibold text-brand-orange hover:text-brand-red transition"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange text-slate-800 dark:text-slate-100 transition"
                />
              </div>
            </div>
          )}

          {authModalTab === 'forgot' && (
            <button
              type="submit"
              className="w-full py-2.5 text-white font-semibold rounded-xl brand-gradient hover:brand-gradient-hover hover:scale-[1.01] active:scale-[0.99] transition shadow-md"
            >
              Send OTP Code
            </button>
          )}

          {authModalTab === 'otp' && (
            <div className="space-y-4 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We've sent a 4-digit verification code to <span className="font-semibold text-slate-700 dark:text-slate-200">{tempEmail}</span>. Enter code below.
              </p>
              <div className="flex gap-3 justify-center">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={data}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    onFocus={(e) => e.target.select()}
                    className="w-12 h-12 text-center text-lg font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange text-slate-800 dark:text-slate-100 transition"
                  />
                ))}
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-white font-semibold rounded-xl brand-gradient hover:brand-gradient-hover hover:scale-[1.01] active:scale-[0.99] transition shadow-md"
              >
                Verify & Sign In
              </button>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {timer > 0 ? (
                  <span>Resend code in <strong className="text-slate-700 dark:text-slate-200">{timer}s</strong></span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-brand-orange font-semibold hover:text-brand-red transition"
                  >
                    Resend OTP Code
                  </button>
                )}
              </div>
            </div>
          )}

          {(authModalTab === 'login' || authModalTab === 'register') && (
            <button
              type="submit"
              className="w-full py-2.5 text-white font-semibold rounded-xl brand-gradient hover:brand-gradient-hover hover:scale-[1.01] active:scale-[0.99] transition shadow-md shadow-brand-orange/10"
            >
              {authModalTab === 'login' ? 'Login to Account' : 'Register Account'}
            </button>
          )}

          {authModalTab === 'forgot' && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setAuthModalTab('login')}
                className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-brand-orange transition"
              >
                Back to Login
              </button>
            </div>
          )}
        </form>

        {/* Social login divider */}
        {(authModalTab === 'login' || authModalTab === 'register') && (
          <div className="px-6 pb-6 space-y-4">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-150 dark:border-slate-800"></div>
              <span className="flex-shrink mx-4 text-xs font-semibold text-slate-400 uppercase">Or Continue With</span>
              <div className="flex-grow border-t border-slate-150 dark:border-slate-800"></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => login('google_user@gmail.com', 'social')}
                className="flex items-center justify-center gap-2 py-2 border border-slate-200 dark:border-slate-700 hover:border-slate-350 dark:hover:border-slate-500 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <img src="https://img.icons8.com/color/48/google-logo.png" className="w-5 h-5" alt="Google" />
                Google
              </button>
              <button
                type="button"
                onClick={() => login('fb_user@gmail.com', 'social')}
                className="flex items-center justify-center gap-2 py-2 border border-slate-200 dark:border-slate-700 hover:border-slate-350 dark:hover:border-slate-500 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <img src="https://img.icons8.com/color/48/facebook-new.png" className="w-5 h-5" alt="Facebook" />
                Facebook
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
