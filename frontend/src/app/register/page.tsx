'use client';

import React, { useState } from 'react';
import { useBankStore } from '../../store/useBankStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, Phone } from 'lucide-react';

export default function RegisterPage() {
  const { login } = useBankStore();
  const router = useRouter();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    // Set state store authenticated
    login(email);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#05060b] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-accentTeal/5 rounded-full filter blur-[120px] top-1/4 left-1/4 -z-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-accentIndigo/10 rounded-full filter blur-[100px] bottom-1/4 right-1/4 -z-10"></div>

      <div className="max-w-md w-full glass-panel p-8 rounded-2xl glow-indigo space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accentIndigo to-accentTeal flex items-center justify-center font-bold text-xl text-darkBg shadow-lg mx-auto">
            A
          </div>
          <h2 className="text-2xl font-bold">Create Your Account</h2>
          <p className="text-sm text-gray-400">Join Apex Bank for borderless wealth management</p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">First Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => { setFirstName(e.target.value); setError(''); }}
                  placeholder="John"
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-accentTeal transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Last Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => { setLastName(e.target.value); setError(''); }}
                  placeholder="Doe"
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-accentTeal transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-3.5 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="john.doe@email.com"
                className="w-full bg-darkCard/50 border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-accentTeal transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-4 top-3.5 text-gray-500" />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 019-2834"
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

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accentTeal to-accentIndigo text-darkBg font-bold shadow-lg hover:shadow-indigo-500/10 hover:opacity-95 transition-all text-sm mt-4"
          >
            Create Account
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-accentTeal hover:underline font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
