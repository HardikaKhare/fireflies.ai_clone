'use client';

import React, { useState, useEffect } from 'react';
import { fetchMeetings, deleteMeeting } from '@/lib/api';
import { MeetingSummary, MeetingDetail } from '@/lib/types';
import MeetingCard from '@/components/dashboard/MeetingCard';
import CreateMeetingModal from '@/components/dashboard/CreateMeetingModal';
import EditMeetingModal from '@/components/dashboard/EditMeetingModal';
import { useToast } from '@/lib/ToastContext';
import {
  Search,
  Sparkles,
  Video,
  Plus,
  RefreshCw
} from 'lucide-react';

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<MeetingSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<MeetingSummary | null>(null);

  const { showToast, confirmDelete } = useToast();

  const categories = ['All', 'Product & Engineering', 'Design & UX', 'Customer Success', 'Sales & Business'];

  const loadMeetings = async () => {
    try {
      setLoading(true);
      const data = await fetchMeetings(searchQuery, selectedCategory);
      setMeetings(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load meetings', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeetings();
  }, [selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadMeetings();
  };

  const handleDeleteMeeting = (id: number) => {
    const target = meetings.find(m => m.id === id);
    confirmDelete(
      'Delete Meeting Recording',
      `Are you sure you want to delete "${target?.title || 'this meeting'}"? This action cannot be undone.`,
      async () => {
        try {
          await deleteMeeting(id);
          setMeetings(prev => prev.filter((m) => m.id !== id));
          showToast('Meeting deleted successfully', 'success');
        } catch (err) {
          console.error(err);
          showToast('Failed to delete meeting', 'error');
        }
      }
    );
  };

  const handleMeetingCreated = (newM: MeetingDetail) => {
    setMeetings([newM, ...meetings]);
    showToast('New meeting created and processed', 'success');
  };

  const handleMeetingUpdated = (updatedM: MeetingDetail) => {
    setMeetings(meetings.map((m) => (m.id === updatedM.id ? updatedM : m)));
    showToast('Meeting updated successfully', 'success');
  };

  const filteredMeetings = meetings.filter((m) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const titleMatch = m.title.toLowerCase().includes(q);
    const summaryMatch = m.overview_summary?.toLowerCase().includes(q);
    const participantMatch = m.participants?.some(p => p.name.toLowerCase().includes(q) || p.email?.toLowerCase().includes(q));
    return titleMatch || summaryMatch || participantMatch;
  });

  const sortedMeetings = [...filteredMeetings].sort((a, b) => {
    if (sortBy === 'newest') return b.id - a.id;
    return a.id - b.id;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#7c3aed] font-bold text-xs tracking-wider uppercase">
            <Sparkles className="w-4 h-4" /> Meetings Archive
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Meetings Library
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            View, search by title or participant, and extract actionable insights from all recorded conversations.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-md shadow-purple-600/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" /> New Meeting
        </button>
      </div>

      {/* Filter & Toolbar Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#7c3aed] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-[#1a0f3a] text-slate-600 dark:text-slate-400 hover:bg-slate-200 border border-slate-200 dark:border-[#341c63]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <form onSubmit={handleSearchSubmit} className="relative w-48 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or participant..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-[#7c3aed]"
            />
          </form>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-700 dark:text-slate-300 font-semibold focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
          </select>
        </div>
      </div>

      {/* Main Meetings Grid */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
          <RefreshCw className="w-8 h-8 animate-spin text-[#7c3aed]" />
          <p className="text-sm font-medium">Fetching meetings...</p>
        </div>
      ) : sortedMeetings.length === 0 ? (
        <div className="py-20 text-center rounded-3xl border border-dashed border-slate-300 dark:border-[#2b1752] bg-white p-8 space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 text-[#7c3aed]">
            <Video className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No meetings found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try searching for a different title or participant name.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedMeetings.map((m) => (
            <MeetingCard
              key={m.id}
              meeting={m}
              onDelete={handleDeleteMeeting}
              onEdit={(meetingToEdit) => setEditingMeeting(meetingToEdit)}
            />
          ))}
        </div>
      )}

      {/* Create & Edit Modals */}
      <CreateMeetingModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleMeetingCreated}
      />
      <EditMeetingModal
        meeting={editingMeeting}
        isOpen={!!editingMeeting}
        onClose={() => setEditingMeeting(null)}
        onSuccess={handleMeetingUpdated}
      />
    </div>
  );
}
