'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { fetchMeetingDetail } from '@/lib/api';
import { MeetingDetail } from '@/lib/types';
import InteractiveTranscript from '@/components/meeting-detail/InteractiveTranscript';
import MediaPlayer from '@/components/meeting-detail/MediaPlayer';
import SummaryPanel from '@/components/meeting-detail/SummaryPanel';
import AIFiltersPanel from '@/components/meeting-detail/AIFiltersPanel';
import { useToast } from '@/lib/ToastContext';
import {
  ChevronLeft,
  Calendar,
  Clock,
  RefreshCw,
  Share2,
  Volume2,
  Lock,
  Plus,
  User,
  Globe
} from 'lucide-react';

export default function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const meetingId = parseInt(resolvedParams.id, 10);
  const { showToast } = useToast();

  const [meeting, setMeeting] = useState<MeetingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [seekTime, setSeekTime] = useState<number | null>(null);

  const loadMeeting = async () => {
    try {
      setLoading(true);
      const data = await fetchMeetingDetail(meetingId);
      setMeeting(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load meeting details', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (meetingId) loadMeeting();
  }, [meetingId]);

  const handleSeek = (time: number) => {
    setSeekTime(time);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-3 text-slate-500">
        <RefreshCw className="w-8 h-8 animate-spin text-[#7c3aed]" />
        <p className="text-sm font-medium">Loading Fireflies meeting workspace...</p>
      </div>
    );
  }

  if (!meeting) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Meeting Not Found</h2>
        <p className="text-xs text-slate-500">The requested meeting recording does not exist or was deleted.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#7c3aed] text-white"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] max-w-[1800px] mx-auto space-y-2 pb-2">
      {/* Top Workspace Header matching Fireflies Screenshot 2 & 4 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Back to meetings library"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>

          <div>
            <h1 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {meeting.title}
            </h1>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium mt-0.5">
              <span>hardika@fireflies.ai</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-slate-400" /> {meeting.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Globe className="w-3 h-3 text-slate-400" /> English (India)</span>
            </div>
          </div>
        </div>

        {/* Header Right Action Buttons matching Screenshot 2 & 4 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Soundbite created!', 'success')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 text-slate-700 dark:text-slate-300 hover:text-slate-900 transition-colors"
          >
            <Volume2 className="w-3.5 h-3.5 text-purple-600" /> Create Soundbite
          </button>

          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 text-slate-500">
            <Lock className="w-3.5 h-3.5" />
          </div>

          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              showToast('Shareable meeting link copied to clipboard!', 'success');
            }}
            className="flex items-center gap-1.5 px-3.5 py-1 rounded-xl text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-md transition-all"
          >
            <Share2 className="w-3.5 h-3.5" /> Share
          </button>
        </div>
      </div>

      {/* Main Fireflies 3-Column Workspace Grid matching Screenshot 2 */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 min-h-0">
        {/* Column 1: AI Filters, Sentiment & Speakers (3 Cols) */}
        <div className="lg:col-span-3 min-h-0">
          <AIFiltersPanel meetingId={meeting.id} onFilterClick={(tag) => showToast(`Filtered by ${tag}`, 'info')} />
        </div>

        {/* Column 2: Summary Overview & Notes (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col min-h-0">
          <SummaryPanel
            meeting={meeting}
            onSeek={handleSeek}
            onRefresh={loadMeeting}
          />
        </div>

        {/* Column 3: Interactive Transcript (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col min-h-0">
          <InteractiveTranscript
            meetingId={meeting.id}
            segments={meeting.transcript_segments || []}
            currentTime={currentTime}
            onSeek={handleSeek}
            onRefresh={loadMeeting}
          />
        </div>
      </div>

      {/* Bottom Media Player Bar Stickied at Bottom */}
      <div className="shrink-0 pt-0.5">
        <MediaPlayer
          audioUrl={meeting.audio_url}
          currentTime={currentTime}
          onTimeUpdate={setCurrentTime}
          seekTime={seekTime}
        />
      </div>
    </div>
  );
}
