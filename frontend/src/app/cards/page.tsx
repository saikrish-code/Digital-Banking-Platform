'use client';

import React, { useState } from 'react';
import { useBankStore, Card } from '../../store/useBankStore';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, EyeOff, Lock, Unlock, Plus } from 'lucide-react';

export default function CardsPage() {
  const { cards, accounts, toggleCardFreeze, updateCardLimit } = useBankStore();
  const [selectedCardId, setSelectedCardId] = useState(cards[0]?.id || '');
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [newLimit, setNewLimit] = useState('');

  const selectedCard = cards.find(c => c.id === selectedCardId) || cards[0];

  const toggleShowDetails = (id: string) => {
    setShowDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUpdateLimit = (e: React.FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(newLimit);
    if (!isNaN(limit) && limit >= 0 && selectedCard) {
      updateCardLimit(selectedCard.id, limit);
      setNewLimit('');
    }
  };

  const formatCardNumber = (num: string, show: boolean) => {
    if (show) {
      return num.replace(/(.{4})/g, '$1 ').trim();
    }
    return `•••• •••• •••• ${num.substring(12)}`;
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Debit &amp; Virtual Cards</h2>
        <p className="text-gray-400 text-sm">Issue new cards, freeze credentials, and customize safety parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Card Visualizer */}
        <div className="lg:col-span-2 space-y-6">
          {selectedCard ? (
            <div className="flex flex-col items-center">
              {/* Premium Card Display */}
              <motion.div
                key={selectedCard.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`w-full max-w-[420px] h-[260px] rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl ${
                  selectedCard.status === 'FROZEN' 
                    ? 'bg-gradient-to-tr from-gray-700 to-gray-900 filter grayscale opacity-75'
                    : selectedCard.cardType === 'VIRTUAL'
                      ? 'bg-gradient-to-tr from-accentIndigo via-[#2E1065] to-[#4C1D95]'
                      : 'bg-gradient-to-tr from-[#1E293B] via-[#0F172A] to-[#020617]'
                }`}
              >
                {/* Glowing chips */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-accentTeal/10 rounded-full filter blur-xl"></div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-lg tracking-wide uppercase">Apex Bank</h3>
                    <p className="text-[10px] text-gray-400 font-semibold tracking-widest">{selectedCard.cardType}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white/10 text-white">
                    {selectedCard.status}
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="text-2xl font-mono tracking-widest">
                    {formatCardNumber(selectedCard.cardNumber, showDetails[selectedCard.id])}
                  </p>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase">Card Holder</p>
                      <p className="text-xs font-semibold tracking-wider">{selectedCard.cardHolderName}</p>
                    </div>
                    <div className="flex space-x-6">
                      <div>
                        <p className="text-[9px] text-gray-400 uppercase">Expiry</p>
                        <p className="text-xs font-mono font-semibold">{selectedCard.expiryDate}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-gray-400 uppercase">CVV</p>
                        <p className="text-xs font-mono font-semibold">
                          {showDetails[selectedCard.id] ? selectedCard.cvv : '•••'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* View togglers */}
              <div className="flex space-x-4 mt-6">
                <button
                  onClick={() => toggleShowDetails(selectedCard.id)}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gray-800/80 hover:bg-gray-700/80 text-xs font-semibold text-gray-200 transition-all border border-gray-700"
                >
                  {showDetails[selectedCard.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                  <span>{showDetails[selectedCard.id] ? 'Hide Numbers' : 'View Credentials'}</span>
                </button>
                <button
                  onClick={() => toggleCardFreeze(selectedCard.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    selectedCard.status === 'FROZEN'
                      ? 'bg-accentTeal text-darkBg border-accentTeal hover:bg-teal-400'
                      : 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                  }`}
                >
                  {selectedCard.status === 'FROZEN' ? <Unlock size={16} /> : <Lock size={16} />}
                  <span>{selectedCard.status === 'FROZEN' ? 'Unfreeze Card' : 'Freeze Card'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="h-60 rounded-2xl border-2 border-dashed border-gray-800 flex items-center justify-center text-gray-500">
              No active cards linked
            </div>
          )}
        </div>

        {/* Right column: Card selectors and Limits controls */}
        <div className="space-y-6">
          {/* Card Select List */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="font-bold text-sm text-gray-300 uppercase tracking-wider">Your Card List</h3>
            <div className="space-y-2">
              {cards.map(c => (
                <button
                  key={c.id}
                  onClick={() => { setSelectedCardId(c.id); }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                    selectedCardId === c.id 
                      ? 'bg-accentIndigo/10 border-accentIndigo/30 text-white'
                      : 'bg-darkCard/20 border-gray-800 text-gray-400 hover:bg-gray-800/10'
                  }`}
                >
                  <p className="text-xs font-bold uppercase">{c.cardType} Visa</p>
                  <p className="text-xs font-mono mt-1 text-gray-500">•••• •••• •••• {c.cardNumber.substring(12)}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Limits Config Widget */}
          {selectedCard && (
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-sm text-gray-300 uppercase tracking-wider">Spending Configurations</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Current Daily Limit:</span>
                  <span className="font-bold text-accentTeal">${selectedCard.dailyLimit.toLocaleString()}</span>
                </div>
              </div>

              <form onSubmit={handleUpdateLimit} className="space-y-3 pt-2">
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1 uppercase font-semibold">New Daily Limit</label>
                  <input
                    type="number"
                    value={newLimit}
                    onChange={e => setNewLimit(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full bg-darkCard/50 border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-accentIndigo"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-accentIndigo text-white font-semibold text-xs transition-all"
                >
                  Update Limits
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
