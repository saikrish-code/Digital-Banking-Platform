'use client';

import React, { useState } from 'react';
import { useBankStore, Budget, SavingsGoal } from '../../store/useBankStore';
import { Plus, Target, PieChart, Sparkles } from 'lucide-react';

export default function BudgetsPage() {
  const { budgets, goals, addBudget, addGoal } = useBankStore();

  // Budget states
  const [bCategory, setBCategory] = useState('');
  const [bLimit, setBLimit] = useState('');

  // Goal states
  const [gName, setGName] = useState('');
  const [gTarget, setGTarget] = useState('');
  const [gDate, setGDate] = useState('');

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(bLimit);
    if (bCategory && !isNaN(limit) && limit > 0) {
      addBudget(bCategory, limit);
      setBCategory('');
      setBLimit('');
    }
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(gTarget);
    if (gName && !isNaN(target) && target > 0) {
      addGoal(gName, target, gDate || new Date().toISOString().split('T')[0]);
      setGName('');
      setGTarget('');
      setGDate('');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Budgets &amp; Savings Goals</h2>
        <p className="text-gray-400 text-sm">Monitor your monthly expenses and build multi-year savings portfolios.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Budgets Column */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2 text-accentTeal">
                <PieChart size={20} />
                <h3 className="font-bold text-lg">Monthly Limits</h3>
              </div>
            </div>

            <div className="space-y-4">
              {budgets.map(b => {
                const ratio = Math.min(1, b.spent / b.amount);
                const percent = Math.round(ratio * 100);
                return (
                  <div key={b.id} className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{b.category}</span>
                      <span className="text-gray-400">
                        ${b.spent.toLocaleString()} / <span className="text-white">${b.amount.toLocaleString()}</span> ({percent}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          percent > 90 ? 'bg-red-500' : percent > 75 ? 'bg-accentGold' : 'bg-accentTeal'
                        }`} 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Budget */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h4 className="font-bold text-sm text-gray-300">Set Category Budget</h4>
            <form onSubmit={handleAddBudget} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Category (e.g. Travel)"
                value={bCategory}
                onChange={e => setBCategory(e.target.value)}
                className="bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-accentTeal"
              />
              <input
                type="number"
                placeholder="Limit Amount"
                value={bLimit}
                onChange={e => setBLimit(e.target.value)}
                className="bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-accentTeal"
              />
              <button
                type="submit"
                className="py-2.5 rounded-lg bg-accentTeal text-darkBg font-bold text-xs hover:opacity-95"
              >
                Set Budget
              </button>
            </form>
          </div>
        </div>

        {/* Savings Goals Column */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <div className="flex items-center space-x-2 text-accentIndigo">
              <Target size={20} />
              <h3 className="font-bold text-lg">Financial Targets</h3>
            </div>

            <div className="space-y-6">
              {goals.map(g => {
                const ratio = Math.min(1, g.currentAmount / g.targetAmount);
                const percent = Math.round(ratio * 100);
                return (
                  <div key={g.id} className="space-y-2 p-3.5 bg-darkCard/20 border border-gray-800/80 rounded-xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-bold text-gray-100">{g.name}</h4>
                        <p className="text-[10px] text-gray-500 font-mono mt-0.5">Target: {g.targetDate}</p>
                      </div>
                      <span className="text-xs font-bold text-accentIndigo">{percent}%</span>
                    </div>

                    <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden my-2">
                      <div className="bg-accentIndigo h-full rounded-full" style={{ width: `${percent}%` }}></div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>Saved: ${g.currentAmount.toLocaleString()}</span>
                      <span>Target: ${g.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Goal */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h4 className="font-bold text-sm text-gray-300">Initiate Savings Goal</h4>
            <form onSubmit={handleAddGoal} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Goal Name (e.g. Home Downpayment)"
                  value={gName}
                  onChange={e => setGName(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Target Sum"
                  value={gTarget}
                  onChange={e => setGTarget(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="date"
                  value={gDate}
                  onChange={e => setGDate(e.target.value)}
                  className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-accentIndigo text-white font-bold text-xs"
                >
                  Create Target
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
