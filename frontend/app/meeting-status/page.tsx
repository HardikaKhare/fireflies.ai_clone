'use client';

import React from 'react';
import { Activity, Radio, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function MeetingStatusPage() {
  const activeBots = [
    { title: 'Weekly Product Team Sync', platform: 'Google Meet', status: 'Recording & Transcribing', duration: '15m 32s', botName: 'Fred AI Notetaker' },
    { title: 'Q3 Sales Strategy & Pipeline Review', platform: 'Zoom', status: 'Scheduled (Joining in 45m)', duration: 'Starts 3:00 PM', botName: 'Fred AI Notetaker' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Activity className="w-6 h-6 text-[#7c3aed]" /> Meeting Status & Live Bot Monitor
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Real-time status of Fred AI Notetaker bot joins, active audio streams, and processing queue.
        </p>
      </div>

      {/* Live Status Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] flex items-center gap-3 shadow-sm">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="block text-xl font-extrabold text-slate-900 dark:text-white">1 Active</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Recording Live</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] flex items-center gap-3 shadow-sm">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-[#7c3aed]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xl font-extrabold text-slate-900 dark:text-white">1 Scheduled</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Upcoming Calls</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] flex items-center gap-3 shadow-sm">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-xl font-extrabold text-slate-900 dark:text-white">100% Healthy</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Audio Stream Health</span>
          </div>
        </div>
      </div>

      {/* Active Bot Queue */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Notetaker Bot Queue</h3>
        <div className="space-y-3">
          {activeBots.map((bot, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-bold">{bot.platform}</span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{bot.title}</h4>
                </div>
                <p className="text-xs text-slate-500 font-medium">Assigned Bot: {bot.botName}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#7c3aed] font-bold">{bot.duration}</span>
                <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                  <Radio className="w-3 h-3 animate-pulse" /> {bot.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
