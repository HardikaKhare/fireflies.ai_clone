'use client';

import React, { useState } from 'react';
import { Settings, User, Bell, Shield, Bot, Save } from 'lucide-react';
import { useToast } from '@/lib/ToastContext';

export default function SettingsPage() {
  const [userName, setUserName] = useState('Hardika Khare');
  const [userEmail, setUserEmail] = useState('hardika@fireflies.ai');
  const [autoJoin, setAutoJoin] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const { showToast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Settings saved successfully!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-[#7c3aed]" /> Account & Workspace Settings
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Manage profile details, Fred AI notetaker preferences, and email notification settings.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Settings Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm pb-2 border-b border-slate-100 dark:border-[#2b1752]">
            <User className="w-4 h-4 text-[#7c3aed]" /> User Profile
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Notetaker Bot Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm pb-2 border-b border-slate-100 dark:border-[#2b1752]">
            <Bot className="w-4 h-4 text-[#7c3aed]" /> Fred AI Notetaker Preferences
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63]">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Auto-Join Scheduled Meetings</h4>
              <p className="text-[11px] text-slate-500">Automatically send Fred AI bot to Zoom & Google Meet calls on calendar.</p>
            </div>
            <input
              type="checkbox"
              checked={autoJoin}
              onChange={(e) => setAutoJoin(e.target.checked)}
              className="w-4 h-4 accent-[#7c3aed] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63]">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Post-Meeting AI Summary Email</h4>
              <p className="text-[11px] text-slate-500">Receive executive summary & action item email after call completion.</p>
            </div>
            <input
              type="checkbox"
              checked={emailDigest}
              onChange={(e) => setEmailDigest(e.target.checked)}
              className="w-4 h-4 accent-[#7c3aed] cursor-pointer"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
        >
          <Save className="w-4 h-4" /> Save Settings
        </button>
      </form>
    </div>
  );
}
