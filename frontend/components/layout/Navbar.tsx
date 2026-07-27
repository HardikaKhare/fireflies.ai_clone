'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Plus,
  Sun,
  Moon,
  ChevronDown
} from 'lucide-react';
import { useTheme } from '@/lib/ThemeContext';

interface NavbarProps {
  onOpenCreateModal?: () => void;
}

export default function Navbar({ onOpenCreateModal }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-14 px-6 border-b border-slate-200 dark:border-[#231245] bg-white dark:bg-[#0f0824] backdrop-blur-md">
      {/* Left Title: Home */}
      <div className="flex items-center gap-6">
        <h1 className="text-base font-extrabold text-[#0f172a] dark:text-white tracking-tight">
          Home
        </h1>

        {/* Center Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-80 sm:w-96 lg:w-[480px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search or ask anything across your meetings..."
            className="w-full pl-9 pr-24 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-[#1a0f3a] border border-purple-200 dark:border-[#341c63] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#7c3aed] transition-all"
            suppressHydrationWarning
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-slate-200 dark:bg-[#2b1752] text-slate-600 dark:text-slate-300">
              Ctrl+K
            </span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
              Beta @AskFred
            </span>
          </div>
        </form>
      </div>

      {/* Right Action Buttons: Theme, Plus, Profile Avatar */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-slate-600 dark:text-slate-300 hover:text-[#7c3aed] transition-all"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          suppressHydrationWarning
        >
          {theme === 'dark' ? <Moon className="w-4 h-4 text-purple-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
        </button>

        {/* Plus Quick Action Button */}
        <button
          onClick={onOpenCreateModal || (() => router.push('/uploads'))}
          className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-slate-600 dark:text-slate-300 hover:text-[#7c3aed] transition-colors"
          title="Add meeting"
        >
          <Plus className="w-4 h-4" />
        </button>

        {/* User Profile Avatar with Hardika Khare */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-[#231245]">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 text-white font-bold text-xs shadow-md">
            <span>HK</span>
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white dark:border-[#0f0824]" />
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">Hardika Khare</span>
            <span className="text-[9px] text-[#7c3aed] dark:text-purple-400 font-semibold">Pro Workspace</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>
      </div>
    </header>
  );
}
