'use client';

import React from 'react';
import './globals.css';
import { useBankStore } from '../store/useBankStore';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  CreditCard, 
  PieChart, 
  MessageSquare, 
  User, 
  LogOut, 
  Globe 
} from 'lucide-react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, logout, email } = useBankStore();
  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname === '/';

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Cards', path: '/cards', icon: CreditCard },
    { name: 'Budgets & Goals', path: '/budgets', icon: PieChart },
    { name: 'AI Assistant', path: '/ai-chat', icon: MessageSquare },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <html lang="en">
      <body className="bg-darkBg text-gray-100 min-h-screen flex flex-col font-sans">
        {isAuthenticated && !isAuthPage ? (
          <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 glass-panel border-r border-gray-800 flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center space-x-3 mb-10">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accentIndigo to-accentTeal flex items-center justify-center font-bold text-lg text-darkBg shadow-lg">
                    A
                  </div>
                  <div>
                    <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                      Apex Bank
                    </h1>
                    <span className="text-xs text-accentTeal font-medium">Neobank Pro</span>
                  </div>
                </div>

                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActive 
                            ? 'bg-accentIndigo/10 text-accentTeal border-l-4 border-accentTeal font-medium shadow-md' 
                            : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
                        }`}
                      >
                        <Icon size={20} className={isActive ? 'text-accentTeal' : ''} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Footer */}
              <div className="pt-6 border-t border-gray-800 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-sm font-semibold">
                    {email ? email.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="truncate w-36">
                    <p className="text-xs text-gray-400">Account</p>
                    <p className="text-sm font-medium text-gray-200 truncate">{email || 'user@apex.com'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors text-sm"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 flex flex-col overflow-y-auto bg-[#0a0c16]">
              {/* Header */}
              <header className="glass-panel py-4 px-8 flex justify-between items-center border-b border-gray-800 shrink-0">
                <div className="flex items-center space-x-2">
                  <Globe size={16} className="text-accentTeal animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-accentTeal">Global Sandbox Cloud</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Network Latency</p>
                    <p className="text-xs font-bold text-accentTeal">1.2ms (E-Ingress)</p>
                  </div>
                </div>
              </header>
              <div className="p-8 flex-1">
                {children}
              </div>
            </main>
          </div>
        ) : (
          /* Unauthenticated layout */
          <div className="flex flex-col flex-1">
            {children}
          </div>
        )}
      </body>
    </html>
  );
}
