import React, { useState } from 'react';
import { 
  SwastikBrandLogo, 
  GoogleLogoSvg, 
  MailIcon, 
  PhoneIcon, 
  LockIcon, 
  UserIcon, 
  CheckIcon, 
  ArrowRightIcon,
  EyeIcon as Eye,
  EyeOffIcon as EyeOff
} from './BrandIcons';
import { useAuth } from '../lib/AuthContext';
import { useAppConfig } from '../lib/AppConfigContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup' | 'forgot';
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onSuccess
}) => {
  const { login, signup } = useAuth();
  const { recordRealSignup, recordRealLogin } = useAppConfig();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  
  // Login / Signup state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide your email / phone and password.');
      return;
    }
    setError('');
    login(email, password);
    recordRealLogin(email);
    if (onSuccess) onSuccess();
    onClose();
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    signup({ name, email, phone }, password);
    recordRealSignup(name, email, phone);
    if (onSuccess) onSuccess();
    onClose();
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      setError('Please enter your registered email address.');
      return;
    }
    setError('');
    setResetSent(true);
  };

  const handleGoogleSignIn = () => {
    setError('');
    const googleUser = 'rider.google@gmail.com';
    login(googleUser, 'google_auth_token');
    recordRealLogin(googleUser);
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-xs">
      <div 
        className="relative w-full max-w-md bg-white rounded-xl p-6 sm:p-7 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-neutral-950 p-1.5 rounded hover:bg-slate-100 transition-colors"
          aria-label="Close authentication modal"
        >
          ✕
        </button>

        {/* Modal Brand Header */}
        <div className="text-center mb-5">
          <div className="flex justify-center mb-2.5">
            <SwastikBrandLogo className="w-10 h-10" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
            Rider & Corporate Portal
          </span>
          <h2 className="text-xl font-black text-neutral-950 tracking-tight mt-1">
            {mode === 'login' && 'Sign In to Swastik Cab'}
            {mode === 'signup' && 'Create Your Rider Account'}
            {mode === 'forgot' && 'Reset Your Password'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login' && 'Access trip receipts, GST billing, and saved Surat routes.'}
            {mode === 'signup' && 'Join satisfied passengers across Gujarat.'}
            {mode === 'forgot' && 'Enter your email or phone to receive recovery instructions.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-2.5 rounded bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        {/* GOOGLE ONE-CLICK SOCIAL BUTTON */}
        {mode !== 'forgot' && (
          <div className="mb-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-300 shadow-2xs transition-colors"
            >
              <GoogleLogoSvg className="w-4 h-4 shrink-0" />
              <span>Continue with Google</span>
            </button>

            <div className="relative my-3.5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-wider text-slate-400">
                <span className="bg-white px-2">Or with Email / Phone</span>
              </div>
            </div>
          </div>
        )}

        {/* 1. LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="login-email">
                Email Address or Phone Number
              </label>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <MailIcon className="w-4 h-4" />
                </span>
                <input
                  id="login-email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com or 98251 77210"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-800" htmlFor="login-password">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => { setMode('forgot'); setError(''); }}
                  className="text-[11px] font-bold text-amber-700 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <LockIcon className="w-4 h-4" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors"
            >
              Sign In to Account
            </button>

            <div className="text-center pt-1.5">
              <span className="text-xs text-slate-500">Don't have an account? </span>
              <button
                type="button"
                onClick={() => { setMode('signup'); setError(''); }}
                className="text-xs font-bold text-neutral-950 hover:underline"
              >
                Sign Up
              </button>
            </div>
          </form>
        )}

        {/* 2. SIGNUP FORM */}
        {mode === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="signup-name">
                Full Name
              </label>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ramesh Patel"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="signup-phone">
                Phone Number
              </label>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <PhoneIcon className="w-4 h-4" />
                </span>
                <input
                  id="signup-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="signup-email">
                Email Address
              </label>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <MailIcon className="w-4 h-4" />
                </span>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="signup-pass">
                Create Password
              </label>
              <div className="relative">
                <span className="text-slate-400 absolute left-3 top-3">
                  <LockIcon className="w-4 h-4" />
                </span>
                <input
                  id="signup-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-9 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors mt-1"
            >
              Create Account
            </button>

            <div className="text-center pt-1.5">
              <span className="text-xs text-slate-500">Already registered? </span>
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className="text-xs font-bold text-neutral-950 hover:underline"
              >
                Sign In
              </button>
            </div>
          </form>
        )}

        {/* 3. FORGOT PASSWORD */}
        {mode === 'forgot' && (
          <div>
            {resetSent ? (
              <div className="text-center py-4 space-y-3">
                <span className="text-emerald-600 flex justify-center">
                  <CheckIcon className="w-6 h-6" />
                </span>
                <h3 className="font-bold text-base text-neutral-950">Reset Instructions Sent</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We have sent secure password recovery instructions to <strong>{forgotEmail}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setResetSent(false); setError(''); }}
                  className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider"
                >
                  <span>Return to Sign In</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="forgot-email">
                    Registered Email Address or Phone Number
                  </label>
                  <div className="relative">
                    <span className="text-slate-400 absolute left-3 top-3">
                      <MailIcon className="w-4 h-4" />
                    </span>
                    <input
                      id="forgot-email"
                      type="text"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="name@example.com or 98765 43210"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors"
                >
                  Send Recovery Link
                </button>

                <div className="text-center pt-1.5">
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setError(''); }}
                    className="text-xs font-bold text-slate-600 hover:text-neutral-950 hover:underline"
                  >
                    Back to Sign In
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
