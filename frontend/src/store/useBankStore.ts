import { create } from 'zustand';

export interface Wallet {
  id: string;
  currency: string;
  balance: number;
  status: string;
  dailyLimit: number;
}

export interface BankAccount {
  id: string;
  accountNumber: string;
  iban: string;
  swift: string;
  accountType: string;
  balance: number;
  currency: string;
  status: string;
}

export interface Card {
  id: string;
  accountId: string;
  cardNumber: string;
  cvv: string;
  expiryDate: string;
  cardType: string;
  cardHolderName: string;
  status: string;
  dailyLimit: number;
}

export interface Transaction {
  id: string;
  senderWalletId?: string;
  receiverWalletId?: string;
  senderAccountId?: string;
  receiverAccountId?: string;
  amount: number;
  currency: string;
  exchangeRate: number;
  type: string;
  status: string;
  reference: string;
  description: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  category: string;
  amount: number;
  spent: number;
  month: number;
  year: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  status: string;
  targetDate: string;
}

export interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

interface BankState {
  isAuthenticated: boolean;
  mfaRequired: boolean;
  token: string | null;
  email: string | null;
  userId: string | null;
  kycStatus: string;
  wallets: Wallet[];
  accounts: BankAccount[];
  cards: Card[];
  transactions: Transaction[];
  budgets: Budget[];
  goals: SavingsGoal[];
  messages: Message[];
  
  // Actions
  login: (email: string) => void;
  logout: () => void;
  verifyMfa: (code: string) => boolean;
  updateKyc: (pan: string, aadhaar: string) => void;
  convertCurrency: (from: string, to: string, amount: number) => void;
  toggleCardFreeze: (cardId: string) => void;
  updateCardLimit: (cardId: string, limit: number) => void;
  addBudget: (category: string, amount: number) => void;
  addGoal: (name: string, target: number, date: string) => void;
  sendMessage: (text: string) => void;
  addTransaction: (amount: number, type: string, desc: string, currency: string) => void;
}

export const useBankStore = create<BankState>((set, get) => ({
  isAuthenticated: false,
  mfaRequired: false,
  token: null,
  email: null,
  userId: null,
  kycStatus: 'NOT_STARTED',
  
  wallets: [
    { id: 'w1', currency: 'USD', balance: 5240.50, status: 'ACTIVE', dailyLimit: 10000 },
    { id: 'w2', currency: 'EUR', balance: 1200.00, status: 'ACTIVE', dailyLimit: 10000 },
    { id: 'w3', currency: 'GBP', balance: 850.00, status: 'ACTIVE', dailyLimit: 10000 }
  ],

  accounts: [
    { id: 'acc1', accountNumber: '8493029482', iban: 'GB29APEX8493029482', swift: 'APEXGB2LXXX', accountType: 'SAVINGS', balance: 12500.00, currency: 'USD', status: 'ACTIVE' },
    { id: 'acc2', accountNumber: '2938492039', iban: 'GB29APEX2938492039', swift: 'APEXGB2LXXX', accountType: 'CURRENT', balance: 3500.00, currency: 'USD', status: 'ACTIVE' }
  ],

  cards: [
    { id: 'card1', accountId: 'acc2', cardNumber: '4532789420398492', cvv: '231', expiryDate: '10/30', cardType: 'VIRTUAL', cardHolderName: 'APEX CUSTOMER', status: 'ACTIVE', dailyLimit: 2500 },
    { id: 'card2', accountId: 'acc2', cardNumber: '5102948203912938', cvv: '762', expiryDate: '05/29', cardType: 'DEBIT', cardHolderName: 'APEX CUSTOMER', status: 'ACTIVE', dailyLimit: 2000 }
  ],

  transactions: [
    { id: 't1', amount: 120.50, currency: 'USD', exchangeRate: 1, type: 'CARD_PAYMENT', status: 'COMPLETED', reference: 'TXN849203948201', description: 'Amazon Superstore', createdAt: '2026-07-08T14:32:00Z' },
    { id: 't2', amount: 45.00, currency: 'USD', exchangeRate: 1, type: 'CARD_PAYMENT', status: 'COMPLETED', reference: 'TXN102948203912', description: 'Uber Rides', createdAt: '2026-07-08T09:12:00Z' },
    { id: 't3', amount: 210.30, currency: 'USD', exchangeRate: 1, type: 'TRANSFER', status: 'COMPLETED', reference: 'TXN748293849203', description: 'Whole Foods Market', createdAt: '2026-07-07T18:45:00Z' },
    { id: 't4', amount: 1500.00, currency: 'USD', exchangeRate: 1, type: 'DEPOSIT', status: 'COMPLETED', reference: 'TXN293849203948', description: 'Monthly Payroll', createdAt: '2026-07-01T08:00:00Z' }
  ],

  budgets: [
    { id: 'b1', category: 'Shopping', amount: 500, spent: 120.50, month: 7, year: 2026 },
    { id: 'b2', category: 'Groceries', amount: 400, spent: 210.30, month: 7, year: 2026 },
    { id: 'b3', category: 'Dining Out', amount: 300, spent: 150.00, month: 7, year: 2026 },
    { id: 'b4', category: 'Entertainment', amount: 200, spent: 45.00, month: 7, year: 2026 }
  ],

  goals: [
    { id: 'g1', name: 'Tesla Model 3', targetAmount: 45000, currentAmount: 12500, status: 'ACTIVE', targetDate: '2028-07-09' },
    { id: 'g2', name: 'Europe Trip 2027', targetAmount: 6000, currentAmount: 2400, status: 'ACTIVE', targetDate: '2027-06-15' }
  ],

  messages: [
    { sender: 'bot', text: 'Hello! I am your Apex AI Personal Banker. How can I assist you with your finances today?', timestamp: '00:45' }
  ],

  login: (email: string) => {
    if (email.includes('mfa')) {
      set({ mfaRequired: true, email });
    } else {
      set({ isAuthenticated: true, email, userId: 'u1', token: 'mock-jwt-token' });
    }
  },

  logout: () => set({ isAuthenticated: false, mfaRequired: false, token: null, email: null, userId: null }),

  verifyMfa: (code: string) => {
    if (code === '123456') {
      const email = get().email;
      set({ isAuthenticated: true, mfaRequired: false, userId: 'u1', token: 'mock-jwt-token' });
      return true;
    }
    return false;
  },

  updateKyc: (pan: string, aadhaar: string) => set({ kycStatus: 'APPROVED' }),

  convertCurrency: (from: string, to: string, amount: number) => {
    const wallets = get().wallets;
    const fromWallet = wallets.find(w => w.currency === from);
    const toWallet = wallets.find(w => w.currency === to);

    if (fromWallet && toWallet && fromWallet.balance >= amount) {
      // Mock FX Rates
      let rate = 1;
      const key = `${from}_${to}`;
      if (key === 'USD_EUR') rate = 0.92;
      else if (key === 'EUR_USD') rate = 1.09;
      else if (key === 'USD_GBP') rate = 0.79;
      else if (key === 'GBP_USD') rate = 1.27;
      else if (key === 'EUR_GBP') rate = 0.86;
      else if (key === 'GBP_EUR') rate = 1.16;

      const converted = amount * rate;

      const updatedWallets = wallets.map(w => {
        if (w.currency === from) return { ...w, balance: w.balance - amount };
        if (w.currency === to) return { ...w, balance: w.balance + converted };
        return w;
      });

      const newTxn: Transaction = {
        id: `t_${Date.now()}`,
        amount,
        currency: from,
        exchangeRate: rate,
        type: 'CONVERSION',
        status: 'COMPLETED',
        reference: `TXN${Math.floor(100000000000 + Math.random() * 900000000000)}`,
        description: `Exchanged ${amount} ${from} to ${to}`,
        createdAt: new Date().toISOString()
      };

      set({ wallets: updatedWallets, transactions: [newTxn, ...get().transactions] });
    }
  },

  toggleCardFreeze: (cardId: string) => {
    const cards = get().cards.map(c => {
      if (c.id === cardId) {
        return { ...c, status: c.status === 'ACTIVE' ? 'FROZEN' : 'ACTIVE' };
      }
      return c;
    });
    set({ cards });
  },

  updateCardLimit: (cardId: string, limit: number) => {
    const cards = get().cards.map(c => {
      if (c.id === cardId) {
        return { ...c, dailyLimit: limit };
      }
      return c;
    });
    set({ cards });
  },

  addBudget: (category: string, amount: number) => {
    const newBudget: Budget = {
      id: `b_${Date.now()}`,
      category,
      amount,
      spent: 0,
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear()
    };
    set({ budgets: [...get().budgets, newBudget] });
  },

  addGoal: (name: string, target: number, date: string) => {
    const newGoal: SavingsGoal = {
      id: `g_${Date.now()}`,
      name,
      targetAmount: target,
      currentAmount: 0,
      status: 'ACTIVE',
      targetDate: date
    };
    set({ goals: [...get().goals, newGoal] });
  },

  sendMessage: (text: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: Message = { sender: 'user', text, timestamp };
    
    // Process response
    let replyText = "Hello! I'm scanning your transaction ledgers. How can I help you today?";
    const query = text.toLowerCase();
    if (query.includes('budget')) {
      replyText = "Scanning your budgets... You have Shopping ($500 limit, 24% used), Groceries ($400 limit, 52% used), Dining Out ($300 limit, 50% used). Your overall budget utilization is healthy at 43%.";
    } else if (query.includes('afford') || query.includes('buy')) {
      replyText = "Looking at your income-to-saving ratio, you save roughly $850/mo. Buying this now will delay your 'Europe Trip' goal by about 2 weeks. Try cutting back on Dining Out this month!";
    } else if (query.includes('score') || query.includes('health')) {
      replyText = "Your Apex Financial Health score is 88/100 (Excellent). This reflects your strong emergency cash cushion and minimal category overspends.";
    }

    const botMessage: Message = { sender: 'bot', text: replyText, timestamp };
    set({ messages: [...get().messages, userMessage, botMessage] });
  },

  addTransaction: (amount: number, type: string, desc: string, currency: string) => {
    const newTxn: Transaction = {
      id: `t_${Date.now()}`,
      amount,
      currency,
      exchangeRate: 1,
      type,
      status: 'COMPLETED',
      reference: `TXN${Math.floor(100000000000 + Math.random() * 900000000000)}`,
      description: desc,
      createdAt: new Date().toISOString()
    };
    
    // Deduct from wallet if transfer/payment
    if (type !== 'DEPOSIT') {
      const wallets = get().wallets.map(w => {
        if (w.currency === currency) {
          return { ...w, balance: Math.max(0, w.balance - amount) };
        }
        return w;
      });
      set({ wallets });
    } else {
      const wallets = get().wallets.map(w => {
        if (w.currency === currency) {
          return { ...w, balance: w.balance + amount };
        }
        return w;
      });
      set({ wallets });
    }

    set({ transactions: [newTxn, ...get().transactions] });
  }
})));
