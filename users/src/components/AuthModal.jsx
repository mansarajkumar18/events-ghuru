import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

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

  useEffect(() => {
    let interval = null;
    if (authModalTab === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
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
      setSuccess('Verification Successful!');
      setTimeout(() => {
        login(tempEmail || 'otp_user@eventsghuru.com', 'dummy');
      }, 800);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dark/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md overflow-hidden bg-surface-container-lowest dark:bg-slate-900 rounded-3xl shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-surface-container-low dark:bg-slate-800">
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
            {authModalTab === 'login' && 'Welcome Back'}
            {authModalTab === 'register' && 'Create Account'}
            {authModalTab === 'forgot' && 'Reset Password'}
            {authModalTab === 'otp' && 'Verify OTP'}
          </h2>
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            className="w-9 h-9 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 flex items-center justify-center text-on-surface-variant dark:text-slate-300 transition"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 p-3 bg-error-container/60 dark:bg-red-950/40 rounded-xl text-on-error-container dark:text-red-300 font-body-sm text-body-sm animate-fade-in">
              <span className="material-symbols-outlined text-[18px] shrink-0">
                error
              </span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2 p-3 bg-emerald-500/15 rounded-xl text-emerald-600 dark:text-emerald-400 font-body-sm text-body-sm animate-fade-in">
              <span className="material-symbols-outlined text-[18px] shrink-0">
                check_circle
              </span>
              <span>{success}</span>
            </div>
          )}

          {(authModalTab === 'login' || authModalTab === 'register') && (
            <div className="flex p-1 bg-surface-container-low dark:bg-slate-800 rounded-full mb-2">
              <button
                type="button"
                onClick={() => {
                  setAuthModalTab('login');
                  setError('');
                }}
                className={`w-1/2 py-2 font-label-md text-label-md rounded-full transition ${
                  authModalTab === 'login'
                    ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                    : 'text-text-muted hover:text-on-surface dark:hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthModalTab('register');
                  setError('');
                }}
                className={`w-1/2 py-2 font-label-md text-label-md rounded-full transition ${
                  authModalTab === 'register'
                    ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                    : 'text-text-muted hover:text-on-surface dark:hover:text-white'
                }`}
              >
                Register
              </button>
            </div>
          )}

          {authModalTab === 'register' && (
            <div className="space-y-1">
              <label className="font-label-badge text-label-badge text-text-muted uppercase">
                Full Name
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                  person
                </span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
              </div>
            </div>
          )}

          {authModalTab !== 'otp' && (
            <div className="space-y-1">
              <label className="font-label-badge text-label-badge text-text-muted uppercase">
                Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                  mail
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
              </div>
            </div>
          )}

          {authModalTab === 'register' && (
            <div className="space-y-1">
              <label className="font-label-badge text-label-badge text-text-muted uppercase">
                Phone Number
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                  call
                </span>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
              </div>
            </div>
          )}

          {(authModalTab === 'login' || authModalTab === 'register') && (
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="font-label-badge text-label-badge text-text-muted uppercase">
                  Password
                </label>
                {authModalTab === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalTab('forgot')}
                    className="font-label-sm text-label-sm text-primary-container hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                  lock
                </span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
              </div>
            </div>
          )}

          {authModalTab === 'forgot' && (
            <button
              type="submit"
              className="w-full py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-[0.98] transition min-h-[44px]"
            >
              Send OTP Code
            </button>
          )}

          {authModalTab === 'otp' && (
            <div className="space-y-4 text-center">
              <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                We&apos;ve sent a 4-digit verification code to{' '}
                <span className="font-bold text-on-surface dark:text-white">
                  {tempEmail}
                </span>
                .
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
                    className="w-12 h-12 text-center font-headline-md text-headline-md bg-surface-container-low dark:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-gradient-mid text-on-surface dark:text-white"
                  />
                ))}
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-[0.98] transition min-h-[44px]"
              >
                Verify &amp; Sign In
              </button>
              <div className="font-body-sm text-body-sm text-text-muted">
                {timer > 0 ? (
                  <span>
                    Resend code in{' '}
                    <strong className="text-on-surface dark:text-white">
                      {timer}s
                    </strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-primary-container font-bold hover:underline"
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
              className="w-full py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-[0.98] transition min-h-[44px]"
            >
              {authModalTab === 'login' ? 'Login to Account' : 'Register Account'}
            </button>
          )}

          {authModalTab === 'forgot' && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setAuthModalTab('login')}
                className="font-label-sm text-label-sm text-text-muted hover:text-primary-container transition"
              >
                Back to Login
              </button>
            </div>
          )}
        </form>

        {(authModalTab === 'login' || authModalTab === 'register') && (
          <div className="px-6 pb-6 space-y-4">
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-border-subtle dark:border-slate-800" />
              <span className="flex-shrink mx-4 font-label-badge text-label-badge text-text-muted uppercase">
                Or Continue With
              </span>
              <div className="flex-grow border-t border-border-subtle dark:border-slate-800" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => login('google_user@gmail.com', 'social')}
                className="flex items-center justify-center gap-2 py-2.5 bg-surface-container-low dark:bg-slate-800 hover:bg-surface-container-high rounded-full font-label-sm text-label-sm text-on-surface dark:text-white transition"
              >
                <img
                  src="https://img.icons8.com/color/48/google-logo.png"
                  className="w-4 h-4"
                  alt="Google"
                />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => login('fb_user@gmail.com', 'social')}
                className="flex items-center justify-center gap-2 py-2.5 bg-surface-container-low dark:bg-slate-800 hover:bg-surface-container-high rounded-full font-label-sm text-label-sm text-on-surface dark:text-white transition"
              >
                <img
                  src="https://img.icons8.com/color/48/facebook-new.png"
                  className="w-4 h-4"
                  alt="Facebook"
                />
                <span>Facebook</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
