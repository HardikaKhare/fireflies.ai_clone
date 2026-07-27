'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MeetingSummary } from '@/lib/types';
import {
  Clock,
  Calendar,
  CheckCircle2,
  Play,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  MessageSquare,
  Tag
} from 'lucide-react';

interface MeetingCardProps {
  meeting: MeetingSummary;
  onDelete: (id: number) => void;
  onEdit: (meeting: MeetingSummary) => void;
}

export default function MeetingCard({ meeting, onDelete, onEdit }: MeetingCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/meetings/${meeting.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col justify-between p-5 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] hover:border-[#7c3aed] dark:hover:border-[#7c3aed] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 cursor-pointer glow-card"
    >
      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-[#7c3aed] dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-[11px] font-bold tracking-wide flex items-center gap-1">
              <Tag className="w-3 h-3 text-[#7c3aed]" />
              {meeting.category || 'Product'}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {meeting.date}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#1a0f3a] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-[#341c63] font-semibold">
            <Clock className="w-3 h-3 text-[#7c3aed]" />
            {meeting.duration}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-[#7c3aed] transition-colors line-clamp-1 flex items-center justify-between gap-2 mb-2">
          <span>{meeting.title}</span>
          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 text-[#7c3aed] transition-opacity shrink-0" />
        </h3>

        {/* Executive Summary Preview */}
        {meeting.overview_summary && (
          <div className="p-3.5 mb-3 rounded-2xl bg-purple-50/70 dark:bg-[#1a0f3a]/60 border border-purple-100 dark:border-[#341c63]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7c3aed] dark:text-purple-300 mb-1">
              <Sparkles className="w-3 h-3" />
              AI Overview
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-2 font-medium">
              {meeting.overview_summary}
            </p>
          </div>
        )}

        {/* Transcript Preview Snippet */}
        {meeting.transcript_preview && (
          <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-4 line-clamp-1 flex items-center gap-1.5 font-normal">
            <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            "{meeting.transcript_preview}"
          </p>
        )}
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-3 border-t border-slate-100 dark:border-[#2b1752] flex items-center justify-between">
        {/* Participants Avatars */}
        <div className="flex items-center -space-x-2 overflow-hidden">
          {meeting.participants && meeting.participants.length > 0 ? (
            meeting.participants.slice(0, 4).map((p, idx) => (
              <img
                key={p.id || idx}
                src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={p.name}
                title={`${p.name} (${p.role || 'Participant'})`}
                className="w-7 h-7 rounded-full border-2 border-white dark:border-[#120a2a] object-cover"
              />
            ))
          ) : (
            <span className="text-xs text-slate-400">Participants</span>
          )}
          {meeting.participants && meeting.participants.length > 4 && (
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-950 border-2 border-white dark:border-[#120a2a] text-[10px] font-bold text-[#7c3aed]">
              +{meeting.participants.length - 4}
            </span>
          )}
        </div>

        {/* Action Items Count & Buttons */}
        <div className="flex items-center gap-2">
          {meeting.action_items_count > 0 && (
            <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="w-3 h-3" />
              {meeting.action_items_count} tasks
            </span>
          )}

          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onEdit(meeting)}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] hover:bg-purple-100 text-slate-600 dark:text-slate-300 hover:text-[#7c3aed] transition-colors"
              title="Edit Meeting Metadata"
              suppressHydrationWarning
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(meeting.id)}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] hover:bg-rose-100 text-slate-600 dark:text-slate-300 hover:text-rose-600 transition-colors"
              title="Delete Meeting"
              suppressHydrationWarning
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleCardClick}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold transition-colors shadow-md shadow-purple-600/20"
              suppressHydrationWarning
            >
              <Play className="w-3 h-3 fill-current" />
              Open
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
