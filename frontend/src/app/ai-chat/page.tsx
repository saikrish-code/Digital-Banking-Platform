'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useBankStore } from '../../store/useBankStore';
import { Bot, Send, Sparkles, MessageSquare } from 'lucide-react';

export default function AiChatPage() {
  const { messages, sendMessage } = useBankStore();
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (input.trim()) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  const handleSuggestion = (prompt: string) => {
    sendMessage(prompt);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const suggestions = [
    "How is my budget looking?",
    "What is my financial health score?",
    "Can I afford a new phone?"
  ];

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col justify-between max-w-4xl mx-auto glass-panel rounded-2xl overflow-hidden shadow-2xl">
      {/* AI Header */}
      <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-darkCard/30 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-accentIndigo/10 flex items-center justify-center text-accentTeal shadow-md">
            <Bot size={22} className="animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-base flex items-center space-x-2">
              <span>Apex AI Personal Banker</span>
              <Sparkles size={14} className="text-accentGold" />
            </h3>
            <p className="text-xs text-gray-400">NLP advisor scanning your global accounts ledgers.</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, idx) => {
          const isUser = m.sender === 'user';
          return (
            <div 
              key={idx} 
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[70%] rounded-2xl p-4 text-sm ${
                isUser 
                  ? 'bg-accentIndigo text-white rounded-br-none shadow-md' 
                  : 'bg-darkCard border border-gray-800 text-gray-200 rounded-bl-none'
              }`}>
                {!isUser && (
                  <div className="flex items-center space-x-1.5 text-accentTeal mb-1 font-semibold text-[10px] uppercase tracking-wider">
                    <Bot size={12} />
                    <span>Apex AI</span>
                  </div>
                )}
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                <p className="text-[9px] text-gray-400 text-right mt-1.5 font-mono">{m.timestamp}</p>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef}></div>
      </div>

      {/* Suggestion Chips */}
      <div className="px-6 py-3 border-t border-gray-800/40 flex flex-wrap gap-2 shrink-0 bg-darkBg/20">
        {suggestions.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleSuggestion(s)}
            className="px-3.5 py-1.5 rounded-full bg-darkCard border border-gray-800 text-xs font-semibold text-gray-300 hover:border-accentTeal hover:text-accentTeal transition-all shadow-sm"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-800 bg-darkCard/20 shrink-0">
        <form onSubmit={handleSend} className="flex space-x-3">
          <input
            type="text"
            placeholder="Ask anything about your budgets, cards, or savings targets..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 bg-darkCard/50 border border-gray-800 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-accentTeal transition-colors"
          />
          <button
            type="submit"
            className="w-12 h-12 rounded-xl bg-accentIndigo hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transition-colors shrink-0"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
