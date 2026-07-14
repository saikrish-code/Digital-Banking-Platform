'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Zap, TrendingUp, Cpu, RefreshCw } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-[#05060b] min-h-screen text-gray-100 flex flex-col justify-between overflow-x-hidden">
      {/* Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accentIndigo to-accentTeal flex items-center justify-center font-bold text-lg text-darkBg shadow-lg">
            A
          </div>
          <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Apex Bank
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="px-5 py-2.5 rounded-xl border border-gray-800 hover:border-gray-700 text-sm font-semibold transition-all">
            Sign In
          </Link>
          <Link href="/register" className="px-5 py-2.5 rounded-xl bg-accentIndigo hover:bg-indigo-500 text-darkBg bg-gradient-to-r from-accentTeal to-accentIndigo text-sm font-semibold shadow-lg hover:shadow-indigo-500/20 transition-all">
            Open Account
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto w-full px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-12 flex-1">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-accentTeal/10 border border-accentTeal/20 text-accentTeal text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} />
            <span>Next-Generation Fintech Platform</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            The Digital Bank For <br />
            <span className="bg-gradient-to-r from-accentTeal via-accentIndigo to-accentGold bg-clip-text text-transparent">
              Global Builders
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl">
            Apex is a borderless financial ecosystem. Hold multiple currencies, spend globally with multi-controls virtual cards, and track expenses via our built-in AI advisor.
          </p>
          <div className="flex items-center space-x-4 pt-4">
            <Link 
              href="/register" 
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-accentTeal to-accentIndigo text-darkBg font-bold shadow-xl hover:shadow-teal-500/20 transition-all text-base"
            >
              Get Started
            </Link>
            <Link 
              href="/login" 
              className="px-8 py-4 rounded-xl border border-gray-800 hover:border-gray-700 text-gray-300 font-semibold transition-all text-base"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Visual Mock Credit Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center relative"
        >
          {/* Card Backing Glow */}
          <div className="absolute w-80 h-48 bg-gradient-to-tr from-accentTeal to-accentIndigo rounded-3xl filter blur-3xl opacity-30 animate-pulse"></div>
          
          <div className="w-[380px] h-[240px] rounded-2xl glass-panel glow-indigo p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accentTeal/10 rounded-full filter blur-xl"></div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Apex Platinum</p>
                <h3 className="font-bold text-lg mt-1">Multi-Currency</h3>
              </div>
              <div className="w-10 h-7 rounded bg-gray-700/50 flex items-center justify-center font-bold text-xs tracking-wider text-accentTeal border border-gray-600">
                FX
              </div>
            </div>

            <div>
              <p className="text-xl font-mono tracking-widest">4532 8904 2938 4920</p>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Holder</p>
                  <p className="text-xs font-semibold tracking-wider">APEX CUSTOMER</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase">Expiry</p>
                  <p className="text-xs font-mono font-semibold">10/30</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Feature Grid */}
      <section className="bg-[#0b0d17] border-t border-gray-900 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h3 className="text-3xl font-bold">Engineered For Financial Excellence</h3>
            <p className="text-gray-400">Everything you expect from a premium bank, enhanced with enterprise automation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl glass-card flex flex-col space-y-4 hover:border-accentTeal/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accentTeal/10 flex items-center justify-center text-accentTeal">
                <Cpu size={24} />
              </div>
              <h4 className="text-xl font-bold">AI Financial Assistant</h4>
              <p className="text-gray-400 text-sm">Get real-time insights, overspending predictions, and saving tips with our built-in natural language advisor.</p>
            </div>

            <div className="p-8 rounded-2xl glass-card flex flex-col space-y-4 hover:border-accentIndigo/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accentIndigo/10 flex items-center justify-center text-accentIndigo">
                <RefreshCw size={24} />
              </div>
              <h4 className="text-xl font-bold">Multi-Currency Wallets</h4>
              <p className="text-gray-400 text-sm">Hold, receive, and convert between USD, EUR, GBP, and INR instantly with institutional-grade FX rates.</p>
            </div>

            <div className="p-8 rounded-2xl glass-card flex flex-col space-y-4 hover:border-accentGold/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accentGold/10 flex items-center justify-center text-accentGold">
                <Shield size={24} />
              </div>
              <h4 className="text-xl font-bold">Advanced Card Controls</h4>
              <p className="text-gray-400 text-sm">Instantly lock cards, configure daily transaction limits, customize security parameters, and manage secure PINs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-8 px-6 text-center text-xs text-gray-500 max-w-7xl mx-auto w-full">
        <p>&copy; 2026 Apex Bank. Licensed by the FCA & FDIC Sandbox. Designed by Antigravity.</p>
      </footer>
    </div>
  );
}
