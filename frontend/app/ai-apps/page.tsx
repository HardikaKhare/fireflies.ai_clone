'use client';

import React from 'react';
import { Sparkles, Bot, Volume2, CheckSquare, MessageSquare, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AIAppsPage() {
  const apps = [
    { title: 'AskFred AI Assistant', category: 'Conversational Intelligence', desc: 'Ask any question about your meeting context, key decisions, or action items.', icon: Bot, href: '/' },
    { title: 'AI Soundbites & Clips', category: 'Audio Highlights', desc: 'Extract short shareable audio clips from key meeting moments.', icon: Volume2, href: '/' },
    { title: 'Action Item Extractor', category: 'Task Automation', desc: 'Automatically extract assigned tasks and due dates from transcript audio.', icon: CheckSquare, href: '/' },
    { title: 'Smart Search & Topic Tracker', category: 'Analytics', desc: 'Filter meetings by questions, dates, sentiment, and custom topics.', icon: MessageSquare, href: '/' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-[#7c3aed]" /> AI Apps & Workflows
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Supercharge your voice conversations with automated Fireflies AI applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {apps.map((app) => {
          const Icon = app.icon;
          return (
            <div key={app.title} className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] space-y-4 shadow-sm hover:shadow-xl hover:border-[#7c3aed] transition-all">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#7c3aed]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">{app.category}</span>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{app.title}</h3>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{app.desc}</p>
              <Link
                href={app.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7c3aed] hover:text-[#6d28d9]"
              >
                Launch App <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
