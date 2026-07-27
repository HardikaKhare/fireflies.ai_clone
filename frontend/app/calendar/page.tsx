'use client';

import React from 'react';
import { Calendar, Clock, Video, Plus, Sparkles } from 'lucide-react';

export default function CalendarPage() {
  const events = [
    { title: 'Q3 Product Strategy & AI Integration Kickoff', time: '10:00 AM - 10:45 AM', platform: 'Zoom', bot: 'Auto-join Enabled' },
    { title: 'Design System Sync - Fireflies UI Modernization', time: '02:00 PM - 02:30 PM', platform: 'Google Meet', bot: 'Auto-join Enabled' },
    { title: 'Engineering Architecture & Tech Debt Sprint', time: '04:00 PM - 05:00 PM', platform: 'Microsoft Teams', bot: 'Auto-join Enabled' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" /> Calendar View
          </h1>
          <p className="text-xs text-slate-400">View upcoming scheduled meetings and Fred AI auto-join status.</p>
        </div>
        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">
          <Plus className="w-4 h-4" /> Connect Calendar
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Today - July 26, 2026</h3>

        <div className="space-y-3">
          {events.map((ev, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm">{ev.title}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-indigo-400" /> {ev.time}</span>
                  <span className="flex items-center gap-1"><Video className="w-3.5 h-3.5 text-purple-400" /> {ev.platform}</span>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> {ev.bot}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
