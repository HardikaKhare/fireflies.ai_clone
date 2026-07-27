'use client';

import React from 'react';
import { BarChart3, Clock, Smile, Sparkles, TrendingUp, Users, Radio } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-[#7c3aed]" /> Meeting Analytics & Intelligence
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Analyze conversation talk time, sentiment trends, and team collaboration statistics.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold">
            <span>Total Talk Time</span>
            <Clock className="w-4 h-4 text-[#7c3aed]" />
          </div>
          <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">12.4 Hours</span>
          <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14% vs last week
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold">
            <span>Average Sentiment</span>
            <Smile className="w-4 h-4 text-emerald-500" />
          </div>
          <span className="block text-2xl font-extrabold text-emerald-600">58% Positive</span>
          <span className="text-[10px] text-slate-500 font-semibold">High meeting engagement</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold">
            <span>Action Item Completion</span>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </div>
          <span className="block text-2xl font-extrabold text-[#7c3aed]">85%</span>
          <span className="text-[10px] text-slate-500 font-semibold">13 of 15 tasks completed</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold">
            <span>Active Team Members</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">6 Members</span>
          <span className="text-[10px] text-slate-500 font-semibold">Across Product & Engineering</span>
        </div>
      </div>

      {/* Speaker Talk Time Breakdown */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Speaker Talk Time & WPM Distribution</h3>
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>Sarah Chen (Product Lead)</span>
              <span className="text-[#7c3aed] font-mono">193 WPM (65% Talk Time)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-[#7c3aed] rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>Hardika Khare (Host)</span>
              <span className="text-purple-500 font-mono">174 WPM (35% Talk Time)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '35%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
