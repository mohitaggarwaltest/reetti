/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * REETTI RIWAAJ — LOGIN PORTAL
 * Shadi Aapki, Sajawat Hamari!
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  AlertCircle, 
  ShieldCheck, 
  CheckCircle2,
  User,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { BrandLogo } from '../components/BrandLogo.tsx';
import { authApi } from '../services/api.ts';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { login, logout, isAdmin, currentUser } = useAuth();

  // Tab State: 'user' for Client Patron, 'admin' for Administrative Portal
  const initialTab = searchParams.get('tab') === 'admin' ? 'admin' : 'user';
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>(initialTab);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Password reset modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetStage, setResetStage] = useState<'request' | 'reset'>('request');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  // Synchronize tab state with query parameters
  useEffect(() => {
    if (searchParams.get('tab') === 'admin') {
      setActiveTab('admin');
    }
  }, [searchParams]);

  const handleTabChange = (tab: 'user' | 'admin') => {
    setActiveTab(tab);
    setError(null);
    setSuccessNotice(null);
    setSearchParams(tab === 'admin' ? { tab: 'admin' } : {});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessNotice(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Please provide both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      // Authenticate with Google Apps Script backend
      await login(cleanEmail, password);

      // Verify Administrative Access if logging in via Admin Portal
      if (activeTab === 'admin') {
        const cachedUser = JSON.parse(sessionStorage.getItem('rr_cached_user') || '{}');
        const isUserAdmin = cachedUser?.role === 'admin';
        
        if (!isUserAdmin) {
          await logout();
          setError('Access Denied: This account is authenticated as a Client Patron and does not have Administrator privileges. Please use Client Login.');
          return;
        }
        navigate('/admin');
      } else {
        const cachedUser = JSON.parse(sessionStorage.getItem('rr_cached_user') || '{}');
        if (cachedUser?.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanForgotEmail = forgotEmail.trim().toLowerCase();
    if (!cleanForgotEmail || !cleanForgotEmail.includes('@')) {
      setError('Please enter a valid email to receive reset instructions.');
      return;
    }
    setResetLoading(true);
    setError(null);
    try {
      const res = await authApi.requestPasswordReset(cleanForgotEmail);
      setResetNotice(res.message || 'If an account exists, a reset code was generated.');
      if (res.data?.resetTokenPreview) {
        setResetToken(res.data.resetTokenPreview);
      }
      setResetStage('reset');
    } catch (err: any) {
      setError(err?.message || 'Could not send reset request.');
    } finally {
      setResetLoading(false);
    }
  };

  const handlePerformReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetToken.trim() || !newPassword) {
      setError('Reset code and new password are required.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    setResetLoading(true);
    setError(null);
    try {
      const res = await authApi.resetPassword(resetToken.trim(), newPassword);
      if (!res.success) {
        throw new Error(res.message || 'Password reset failed.');
      }
      setSuccessNotice('Your password has been reset successfully! Please sign in with your new password.');
      setShowForgotModal(false);
      setResetStage('request');
      setResetToken('');
      setNewPassword('');
    } catch (err: any) {
      setError(err?.message || 'Password reset failed.');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] pt-28 pb-16 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white border-2 border-[#B8863B]/35 rounded-3xl shadow-2xl p-7 sm:p-9 relative overflow-hidden">
        
        {/* Top Gold Corner Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#B8863B]/15 to-transparent rounded-bl-full pointer-events-none" />

        {/* Brand Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <BrandLogo size="md" variant="maroon" />
          <h2 className="font-serif text-2xl font-bold text-[#4B0718] mt-3">
            {activeTab === 'admin' ? 'Administrator Portal' : 'Welcome to Reetti Riwaaj'}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            {activeTab === 'admin' 
              ? 'Authorized management console for Reetti Riwaaj staff'
              : 'Sign in to access your celebration bookings & enquiries'}
          </p>
        </div>

        {/* Secure Role Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-[#F7EBDD] rounded-xl border border-[#B8863B]/30 mb-6">
          <button
            type="button"
            onClick={() => handleTabChange('user')}
            className={`py-2 px-3 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'user'
                ? 'bg-white text-[#790D25] shadow-sm border border-[#B8863B]/20 font-bold'
                : 'text-stone-600 hover:text-[#4B0718]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Client Patron</span>
          </button>
          
          <button
            type="button"
            onClick={() => handleTabChange('admin')}
            className={`py-2 px-3 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'admin'
                ? 'bg-[#790D25] text-white shadow-sm font-bold'
                : 'text-stone-600 hover:text-[#790D25]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Admin Security Verification Notice */}
        {activeTab === 'admin' && (
          <div className="mb-5 p-3 rounded-xl bg-[#FFF9F0] border border-[#B8863B]/35 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#790D25] shrink-0 mt-0.5" />
            <div className="text-[11px] text-stone-700 leading-relaxed">
              <strong className="text-[#790D25]">Strict Authentication Required:</strong> Only authorized staff accounts with a valid administrator password can unlock the Admin Dashboard.
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Success Notification */}
        {successNotice && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successNotice}</span>
          </div>
        )}

        {/* Unified Sign-in Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#4B0718] mb-1">
              {activeTab === 'admin' ? 'Administrator Email' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeTab === 'admin' ? 'admin@reetiriwaaj.com' : 'name@example.com'}
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25] focus:ring-1 focus:ring-[#790D25]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#4B0718]">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotEmail(email);
                  setResetStage('request');
                  setError(null);
                  setShowForgotModal(true);
                }}
                className="text-[11px] text-[#B8863B] hover:text-[#790D25] font-medium transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your secure password"
                className="w-full pl-9 pr-10 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:border-[#790D25] focus:ring-1 focus:ring-[#790D25]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 accent-[#790D25] rounded"
            />
            <label htmlFor="remember-me" className="ml-2 text-xs text-stone-600 select-none">
              Keep me signed in
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${
              activeTab === 'admin'
                ? 'bg-gradient-to-r from-[#790D25] to-[#4B0718] hover:from-[#8F122E] hover:to-[#5E091E]'
                : 'bg-[#790D25] hover:bg-[#4B0718]'
            }`}
          >
            {loading ? (
              <span>Verifying Credentials...</span>
            ) : activeTab === 'admin' ? (
              <>
                <ShieldCheck className="w-4 h-4 text-[#D6B36A]" />
                <span>Verify & Enter Admin Console</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="mt-6 text-center text-xs text-stone-600">
          {activeTab === 'admin' ? (
            <p>
              Not an administrator?{' '}
              <button
                type="button"
                onClick={() => handleTabChange('user')}
                className="font-semibold text-[#790D25] hover:underline"
              >
                Switch to Client Login
              </button>
            </p>
          ) : (
            <p>
              New to Reetti Riwaaj?{' '}
              <Link to="/signup" className="font-semibold text-[#790D25] hover:underline">
                Create Patron Account
              </Link>
            </p>
          )}
        </div>

        {/* Forgot Password Modal */}
        {showForgotModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-sm bg-white p-6 rounded-2xl border border-[#B8863B]/40 shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                <KeyRound className="w-5 h-5 text-[#790D25]" />
                <h3 className="font-serif text-lg font-bold text-[#4B0718]">
                  Reset Account Password
                </h3>
              </div>

              {resetStage === 'request' ? (
                <form onSubmit={handleRequestReset} className="space-y-3 mt-3">
                  <p className="text-xs text-stone-600">
                    Enter your registered email address to generate a secure recovery code.
                  </p>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-[#790D25]"
                  />
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setResetStage('reset')}
                      className="text-[11px] text-[#B8863B] hover:underline"
                    >
                      Already have a code?
                    </button>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(false)}
                        className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={resetLoading}
                        className="px-4 py-1.5 bg-[#790D25] text-white text-xs font-semibold rounded-lg hover:bg-[#4B0718] disabled:opacity-50"
                      >
                        {resetLoading ? 'Requesting...' : 'Get Code'}
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePerformReset} className="space-y-3 mt-3">
                  {resetNotice && (
                    <div className="p-2 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                      {resetNotice}
                    </div>
                  )}
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      Reset Code
                    </label>
                    <input
                      type="text"
                      required
                      value={resetToken}
                      onChange={(e) => setResetToken(e.target.value)}
                      placeholder="Enter reset code"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-[#790D25]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      New Password (min 6 chars)
                    </label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-[#790D25]"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setResetStage('request')}
                      className="text-[11px] text-stone-500 hover:underline"
                    >
                      Back
                    </button>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(false)}
                        className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={resetLoading}
                        className="px-4 py-1.5 bg-[#790D25] text-white text-xs font-semibold rounded-lg hover:bg-[#4B0718] disabled:opacity-50"
                      >
                        {resetLoading ? 'Resetting...' : 'Save Password'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
