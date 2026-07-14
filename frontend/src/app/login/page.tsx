'use client';

import React, { useState } from 'react';
import { useBankStore } from '../../store/useBankStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const { login, verifyMfa, mfaRequired, isAuthenticated } = useBankStore();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    // Simulate check. If email includes "mfa", prompt for code.
    login(email);
    if (!email.includes('mfa')) {
      router.push('/dashboard');
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const success = verifyMfa(mfaCode);
    if (success) {
      router.push('/dashboard');
    } else {
      setError('Invalid MFA Code. Use code 123456 for testing.');
    }
  };

  return (
    <div className="min-h-screen bg-[#05060b] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute w-[500px] h-[500px] bg-accentIndigo/10 rounded-full filter blur-[120px] top-1/4 left-1/4 -z-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-accentTeal/5 rounded-full filter blur-[100px] bottom-1/4 right-1/4 -z-10"></div>

      <div className="max-w-md w-full glass-panel p-8 rounded-2xl glow-indigo space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accentIndigo to-accentTeal flex items-center justify-center font-bold text-xl text-darkBg shadow-lg mx-auto">
            A
          </div>
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="text-sm text-gray-400">
            {mfaRequired ? 'Enter your MFA verification code' : 'Sign in to access your Apex secure accounts'}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs text-center font-medium">
            {error}
          </div>
        )}

        {!mfaRequired ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-3.5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="demo@apex.com (or demo-mfa@apex.com)"
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-accentTeal transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-3.5 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-accentTeal transition-colors"
                />
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-accentTeal hover:underline cursor-pointer font-medium">Forgot password?</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accentTeal to-accentIndigo text-darkBg font-bold shadow-lg hover:shadow-indigo-500/10 hover:opacity-95 transition-all text-sm mt-2"
            >
              Sign In Securely
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="flex justify-center space-x-2 text-accentTeal mb-4">
              <ShieldCheck size={40} className="animate-bounce" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 text-center">6-Digit Code</label>
              <input
                type="text"
                maxLength={6}
                value={mfaCode}
                onChange={(e) => { setMfaCode(e.target.value); setError(''); }}
                placeholder="123456"
                className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-4 text-center text-2xl tracking-widest font-mono focus:outline-none focus:border-accentTeal transition-colors"
              />
              <p className="text-[10px] text-gray-500 text-center mt-2">Enter code 123456 to verify (simulated TOTP)</p>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-accentTeal text-darkBg font-bold shadow-lg hover:opacity-95 transition-all text-sm"
            >
              Verify Code
            </button>
          </form>
        )}

        <div className="text-center pt-2">
          <p className="text-xs text-gray-400">
            Don't have an account?{' '}
            <Link href="/register" className="text-accentTeal hover:underline font-semibold">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
