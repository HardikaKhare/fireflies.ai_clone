'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchMeetings } from '@/lib/api';
import { MeetingSummary } from '@/lib/types';
import { useToast } from '@/lib/ToastContext';
import {
  Mic,
  Calendar,
  Plus,
  Bot,
  Sparkles,
  ChevronDown,
  Globe,
  RefreshCw,
  Star,
  UserPlus,
  Video,
  Clock,
  CheckSquare,
  Users
} from 'lucide-react';

export default function HomeDashboardPage() {
  const [meetings, setMeetings] = useState<MeetingSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoJoin, setAutoJoin] = useState(true);
  const { showToast } = useToast();

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const data = await fetchMeetings();
      setMeetings(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load recent meetings feed', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="max-w-[1700px] mx-auto space-y-6 pb-12 text-sm">
      {/* Main 2-Column Home Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Welcome Banner, Workspace Stats & My Feed (~8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Welcome Banner Requested by User */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-50 via-white to-purple-50/50 dark:from-[#1a0f3a] dark:via-[#120a2a] dark:to-[#1a0f3a] border border-purple-100 dark:border-[#2b1752] shadow-sm space-y-1">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Welcome back, Hardika
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              Here is what Fred captured across your workspace.
            </p>
          </div>

          {/* 4 Workspace Metrics Cards Requested by User */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Metric 1: Meetings */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Meetings</span>
                <Video className="w-4 h-4 text-[#7c3aed]" />
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {meetings.length || 7}
              </p>
            </div>

            {/* Metric 2: Hours captured */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Hours captured</span>
                <Clock className="w-4 h-4 text-purple-500" />
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                0.8h
              </p>
            </div>

            {/* Metric 3: Open action items */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Open action items</span>
                <CheckSquare className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                40
              </p>
            </div>

            {/* Metric 4: People */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">People</span>
                <Users className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                11
              </p>
            </div>
          </div>

          {/* My Feed Section with Increased Font Size */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
            {/* Feed Tab Header */}
            <div className="border-b border-slate-100 dark:border-[#2b1752] pb-3 flex items-center justify-between">
              <span className="text-sm font-extrabold text-[#7c3aed] border-b-2 border-[#7c3aed] pb-3 px-1">
                My Feed
              </span>
              <button
                onClick={() => showToast('Invite link copied!', 'info')}
                className="text-xs font-bold text-[#7c3aed] hover:underline flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" /> Invite Coworkers
              </button>
            </div>

            <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" /> Mar 17 - Mar 23 · {meetings.length || 4} Meetings
            </div>

            {loading ? (
              <div className="py-12 text-center space-y-2 text-slate-400">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto text-[#7c3aed]" />
                <p>Loading your meeting highlights...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {meetings.map((m) => (
                  <div key={m.id} className="p-5 rounded-2xl bg-slate-50/70 dark:bg-[#1a0f3a]/60 border border-slate-200 dark:border-[#2b1752] space-y-3 transition-all hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-purple-100 text-[#7c3aed] flex items-center justify-center font-extrabold text-sm">
                          {m.title.charAt(0)}
                        </div>
                        <div>
                          <Link href={`/meetings/${m.id}`} className="font-extrabold text-base text-slate-900 dark:text-white hover:text-[#7c3aed]">
                            {m.title}
                          </Link>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">{m.date} · {m.duration}</p>
                        </div>
                      </div>

                      <Link
                        href={`/meetings/${m.id}`}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-100 text-[#7c3aed] text-xs font-bold hover:bg-purple-200 transition-colors"
                      >
                        View Notes
                      </Link>
                    </div>

                    {/* Bullet Highlights with Increased Text Size */}
                    <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-2">
                      <div className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <p>
                          <strong className="text-slate-900 dark:text-white">Executive Highlights:</strong> {m.overview_summary || 'Team discussed sprint targets and key performance metrics.'}
                        </p>
                      </div>
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                        <p>
                          <strong className="text-slate-900 dark:text-white">Key Takeaway:</strong> Action items assigned to team members with priority deliverables.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Controls & Notetaker Box (~4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Top Big Action Button */}
          <button
            onClick={() => showToast('Connecting Fireflies bot to live meeting...', 'info')}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <Mic className="w-4 h-4" /> Add to live meeting
          </button>

          {/* Fireflies Notetaker Box */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white text-sm">
              <Bot className="w-4.5 h-4.5 text-[#7c3aed]" /> Fireflies Notetaker
            </div>

            <div className="flex items-center justify-between py-1">
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-200 text-xs sm:text-sm">Auto join calendar meetings</p>
                <p className="text-xs text-slate-400">All meetings with web-conf link ∨</p>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => setAutoJoin(!autoJoin)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${autoJoin ? 'bg-[#7c3aed]' : 'bg-slate-300'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${autoJoin ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-[#2b1752] space-y-2 text-xs">
              <div>
                <span className="text-slate-400">Send email recap to</span>
                <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 cursor-pointer">
                  Everyone on the invite <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 pt-1">
                <Globe className="w-4 h-4 text-slate-400" />
                <span>Meeting language <strong className="text-[#7c3aed] cursor-pointer">English (US)</strong></span>
              </div>
            </div>
          </div>

          {/* Upcoming Meetings Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-4 text-center">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm text-left">
              <Calendar className="w-4 h-4 text-emerald-600" /> Upcoming Meetings
            </div>

            <div className="py-4 space-y-2">
              <Calendar className="w-9 h-9 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">No meetings in the next 2 days</p>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Schedule a meeting on your calendar or transcribe a live meeting.
              </p>
            </div>

            <button
              onClick={() => showToast('Opening calendar scheduler...', 'info')}
              className="px-5 py-2 rounded-xl bg-[#7c3aed] text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-[#6d28d9]"
            >
              + New
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
