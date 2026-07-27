'use client';

import React, { useState } from 'react';
import { X, Sparkles, Plus, Trash2, Video, User } from 'lucide-react';
import { createMeeting } from '@/lib/api';
import { MeetingDetail } from '@/lib/types';

interface CreateMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newMeeting: MeetingDetail) => void;
}

export default function CreateMeetingModal({ isOpen, onClose, onSuccess }: CreateMeetingModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Product & Engineering');
  const [duration, setDuration] = useState('15m 00s');
  const [audioUrl, setAudioUrl] = useState('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setLoading(true);
      const created = await createMeeting({
        title: title.trim(),
        date: new Date().toISOString().split('T')[0],
        duration: duration || '15m 00s',
        category: category,
        audio_url: audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        overview_summary: summary || 'AI meeting summary automatically generated.',
        participants: [
          { name: 'Alex Rivera', role: 'Lead Architect', avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
          { name: 'Sarah Chen', role: 'VP Product', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }
        ],
        action_items: [
          { text: 'Review team feedback on latest product features', assignee: 'Alex Rivera', completed: false, priority: 'High' }
        ],
        key_topics: [
          { topic: 'Project Introduction & Objectives', timestamp: 0.0, summary: 'Overview of meeting agenda and primary goals.' }
        ],
        transcript_segments: [
          { speaker_name: 'Sarah Chen', start_time: 0.0, end_time: 15.0, text: `Welcome to our session on ${title}. Today we are going through the core deliverables.` },
          { speaker_name: 'Alex Rivera', start_time: 16.0, end_time: 45.0, text: 'Great! Let us dive into the implementation details and next steps.' }
        ]
      });
      onSuccess(created);
      onClose();
      // reset
      setTitle('');
      setSummary('');
    } catch (err) {
      console.error(err);
      alert('Failed to create meeting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-lg">
            <Video className="w-5 h-5" />
            <span>Create New Meeting</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Meeting Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Q4 Sprint Planning & Product Specs"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option>Product & Engineering</option>
                <option>Design & UX</option>
                <option>Customer Success</option>
                <option>Sales & Business</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Duration</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 20m 15s"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Audio Recording URL</label>
            <input
              type="url"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              placeholder="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 font-mono text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Executive Summary</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Enter brief high-level meeting summary..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              {loading ? 'Creating...' : 'Create & Process'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
