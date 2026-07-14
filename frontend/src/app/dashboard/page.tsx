'use client';

import React, { useState } from 'react';
import { useBankStore, Transaction } from '../../store/useBankStore';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  RefreshCw, 
  Send, 
  Plus, 
  Copy, 
  Check 
} from 'lucide-react';

export default function Dashboard() {
  const { wallets, accounts, transactions, convertCurrency, addTransaction } = useBankStore();
  const [activeWallet, setActiveWallet] = useState(wallets[0]?.currency || 'USD');
  const currentWallet = wallets.find(w => w.currency === activeWallet) || wallets[0];

  // Convert states
  const [fromCurr, setFromCurr] = useState('USD');
  const [toCurr, setToCurr] = useState('EUR');
  const [convAmount, setConvAmount] = useState('');

  // Quick Send States
  const [sendDesc, setSendDesc] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [sendTarget, setSendTarget] = useState('demo@apex.com');

  // Copy states
  const [copiedText, setCopiedText] = useState('');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(convAmount);
    if (!isNaN(amt) && amt > 0) {
      convertCurrency(fromCurr, toCurr, amt);
      setConvAmount('');
    }
  };

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(sendAmount);
    if (!isNaN(amt) && amt > 0) {
      addTransaction(amt, 'TRANSFER', sendDesc || 'Quick Send Transfer', activeWallet);
      setSendAmount('');
      setSendDesc('');
    }
  };

  const handleDeposit = () => {
    addTransaction(500, 'DEPOSIT', 'Demo cash top up', activeWallet);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Financial Hub</h2>
          <p className="text-gray-400 text-sm">Real-time ledger overview, transactions, and global FX tools.</p>
        </div>
        <button
          onClick={handleDeposit}
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-accentTeal hover:bg-teal-400 text-darkBg font-bold transition-all shadow-lg hover:shadow-teal-500/10"
        >
          <Plus size={18} />
          <span>Top Up $500</span>
        </button>
      </div>

      {/* Balances Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Balances Card */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col justify-between min-h-[220px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-accentIndigo/5 rounded-full filter blur-2xl"></div>
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-accentTeal uppercase tracking-wider">Multi-Currency Wallet</span>
              <div className="flex bg-gray-800/60 p-1 rounded-xl">
                {wallets.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setActiveWallet(w.currency)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all ${
                      activeWallet === w.currency ? 'bg-darkCard text-white shadow-md' : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {w.currency}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-gray-400">Available Balance</p>
              <h3 className="text-4xl font-extrabold tracking-tight">
                {currentWallet?.currency === 'USD' && '$'}
                {currentWallet?.currency === 'EUR' && '€'}
                {currentWallet?.currency === 'GBP' && '£'}
                {currentWallet?.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-lg font-semibold ml-2 text-gray-400">{currentWallet?.currency}</span>
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-6 pt-6 border-t border-gray-800/60 mt-6">
            <div>
              <p className="text-xs text-gray-500">Wallet Status</p>
              <p className="text-sm font-semibold text-accentTeal">{currentWallet?.status}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Daily Spend Limit</p>
              <p className="text-sm font-semibold">${currentWallet?.dailyLimit.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Traditional Checking / Savings Details */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <span className="text-xs font-bold text-accentGold uppercase tracking-wider">Account Specifications</span>
          
          <div className="space-y-4 flex-1 justify-center flex flex-col">
            {accounts.map(acc => (
              <div key={acc.id} className="p-3 bg-darkCard/40 border border-gray-800 rounded-xl hover:border-gray-700 transition-colors">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400 font-medium">{acc.accountType} Account</span>
                  <span className="text-xs font-semibold text-gray-200">${acc.balance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mt-2 text-xs">
                  <span className="text-gray-500 font-mono text-[10px]">{acc.iban}</span>
                  <button onClick={() => copyToClipboard(acc.iban)} className="text-gray-400 hover:text-accentTeal">
                    {copiedText === acc.iban ? <Check size={12} className="text-accentTeal" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ledger lists & conversion controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction History */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">Transaction Ledger</h3>
            <span className="text-xs text-gray-400 hover:text-accentTeal cursor-pointer">Export CSV</span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[380px] pr-2">
            {transactions.map((t) => {
              const isDebit = t.type !== 'DEPOSIT';
              return (
                <div key={t.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-800/20 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDebit ? 'bg-red-500/10 text-red-400' : 'bg-accentTeal/10 text-accentTeal'
                    }`}>
                      {isDebit ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-200">{t.description}</p>
                      <p className="text-[10px] text-gray-500 font-mono mt-0.5">{t.reference} &bull; {new Date(t.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${isDebit ? 'text-red-400' : 'text-accentTeal'}`}>
                      {isDebit ? '-' : '+'}
                      {t.currency === 'USD' && '$'}
                      {t.currency === 'EUR' && '€'}
                      {t.currency === 'GBP' && '£'}
                      {t.amount.toFixed(2)}
                    </p>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t.type}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Panel: Convert & Quick Send widgets */}
        <div className="space-y-6">
          {/* FX Converter */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 text-accentTeal">
              <RefreshCw size={18} />
              <h3 className="font-bold">Currency Exchange</h3>
            </div>
            
            <form onSubmit={handleConvert} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1 uppercase font-semibold">From</label>
                  <select 
                    value={fromCurr} 
                    onChange={e => setFromCurr(e.target.value)}
                    className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1 uppercase font-semibold">To</label>
                  <select 
                    value={toCurr} 
                    onChange={e => setToCurr(e.target.value)}
                    className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 mb-1 uppercase font-semibold">Exchange Amount</label>
                <input
                  type="number"
                  value={convAmount}
                  onChange={e => setConvAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-accentTeal"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-accentTeal text-darkBg font-bold text-xs shadow-md transition-all hover:opacity-95"
              >
                Execute Conversion
              </button>
            </form>
          </div>

          {/* Quick Send */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 text-accentIndigo">
              <Send size={18} />
              <h3 className="font-bold">Quick Send</h3>
            </div>
            
            <form onSubmit={handleQuickSend} className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Recipient (e.g. user@apex.com)"
                  value={sendTarget}
                  onChange={e => setSendTarget(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Purpose / Description"
                  value={sendDesc}
                  onChange={e => setSendDesc(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="number"
                  placeholder="0.00"
                  value={sendAmount}
                  onChange={e => setSendAmount(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-accentIndigo"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-accentIndigo hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all"
              >
                Send Money
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
