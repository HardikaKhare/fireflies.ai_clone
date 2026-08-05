'use client';

import React from 'react';
import { BarChart3, Clock } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-[#7c3aed]" /> Analytics
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Track meeting talk-time, sentiment trends, and team conversation insights.
        </p>
      </div>

      {/* Uniform Coming Soon Card */}
      <div className="p-12 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm text-center space-y-4">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#7c3aed]">
          <Clock className="w-7 h-7" />
        </div>
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-extrabold border border-purple-200 mb-2">
            COMING SOON
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Conversation Analytics</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed mt-1">
            This feature is currently in private beta and will be available in our upcoming release.
          </p>
        </div>
      </div>
    </div>
  );
}
