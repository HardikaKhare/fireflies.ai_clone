'use client';

import React from 'react';
import { Clock } from 'lucide-react';

export default function ComingSoonPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] p-6 text-center space-y-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-purple-100 dark:bg-purple-950/60 text-[#7c3aed] shadow-sm">
        <Clock className="w-8 h-8 animate-pulse" />
      </div>
      
      <div className="space-y-1 max-w-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-extrabold border border-purple-200 dark:border-purple-800">
          COMING SOON
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white pt-2">
          Coming Soon
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          This feature is currently in private beta and will be available in our upcoming release.
        </p>
      </div>
    </div>
  );
}
