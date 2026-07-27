'use client';

import React, { useState } from 'react';
import { Bot, Radio, CheckCircle2, Shield, Sparkles, Settings } from 'lucide-react';
import { useToast } from '@/lib/ToastContext';

export default function FredAIPage() {
  const [botName, setBotName] = useState('Fred AI Notetaker');
  const [joinBehavior, setJoinBehavior] = useState('all');
  const { showToast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Fred AI settings updated!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Bot className="w-6 h-6 text-[#7c3aed]" /> Fred AI Notetaker Bot Configuration
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Configure how Fred AI joins live calls, transcribes audio streams, and generates notes.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#7c3aed]">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Fred AI Status: Active</h3>
            <p className="text-xs text-slate-500">Connected to Google Calendar & Zoom Workspaces</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4" /> Ready to Join
        </span>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-[#2b1752]">Bot Join Rules</h3>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Bot Display Name in Calls</label>
          <input
            type="text"
            value={botName}
            onChange={(e) => setBotName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Auto-Join Rule</label>
          <select
            value={joinBehavior}
            onChange={(e) => setJoinBehavior(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200"
          >
            <option value="all">Join all calendar invites containing Zoom/Meet link</option>
            <option value="owned">Join only meetings hosted by me</option>
            <option value="internal">Join internal team meetings only</option>
          </select>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#7c3aed] text-white text-xs font-bold shadow-md shadow-purple-600/20"
        >
          <Sparkles className="w-4 h-4" /> Save Bot Preferences
        </button>
      </form>
    </div>
  );
}
