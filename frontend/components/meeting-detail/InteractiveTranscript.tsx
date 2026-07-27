'use client';

import React, { useState, useRef, useEffect } from 'react';
import { TranscriptSegment } from '@/lib/types';
import {
  Search,
  Download,
  Copy,
  Edit2,
  Trash2,
  Filter,
  Volume2,
  Check,
  Plus
} from 'lucide-react';
import { updateTranscriptSegment, deleteTranscriptSegment, addTranscriptSegment } from '@/lib/api';
import { useToast } from '@/lib/ToastContext';

interface InteractiveTranscriptProps {
  meetingId: number;
  segments: TranscriptSegment[];
  currentTime: number;
  onSeek: (time: number) => void;
  onRefresh: () => void;
}

export default function InteractiveTranscript({
  meetingId,
  segments,
  currentTime,
  onSeek,
  onRefresh
}: InteractiveTranscriptProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('All');
  const [autoScroll, setAutoScroll] = useState(true);
  const [editingSegment, setEditingSegment] = useState<TranscriptSegment | null>(null);
  const [editText, setEditText] = useState('');
  const [editSpeaker, setEditSpeaker] = useState('');
  const [copied, setCopied] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newText, setNewText] = useState('');
  const [newSpeaker, setNewSpeaker] = useState('Hardika Khare');
  const [newStartTime, setNewStartTime] = useState('0');

  const { showToast, confirmDelete } = useToast();
  const activeRowRef = useRef<HTMLDivElement | null>(null);

  const speakers = Array.from(new Set(segments.map((s) => s.speaker_name)));

  const activeSegmentIndex = segments.findIndex(
    (s) => currentTime >= s.start_time && currentTime <= s.end_time + 0.5
  );

  useEffect(() => {
    if (autoScroll && activeRowRef.current) {
      activeRowRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeSegmentIndex, autoScroll]);

  const filteredSegments = segments.filter((s) => {
    const matchesSpeaker = selectedSpeaker === 'All' || s.speaker_name === selectedSpeaker;
    const matchesSearch =
      !searchQuery ||
      s.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.speaker_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpeaker && matchesSearch;
  });

  const formatTimestamp = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCopyTranscript = () => {
    const text = segments.map((s) => `[${formatTimestamp(s.start_time)}] ${s.speaker_name}: ${s.text}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('Transcript copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const text = segments.map((s) => `[${formatTimestamp(s.start_time)}] ${s.speaker_name}: ${s.text}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meeting_${meetingId}_transcript.txt`;
    a.click();
    showToast('Exporting TXT file...', 'info');
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSegment || !editingSegment.id) return;
    try {
      await updateTranscriptSegment(editingSegment.id, {
        speaker_name: editSpeaker,
        text: editText
      });
      setEditingSegment(null);
      onRefresh();
      showToast('Line updated', 'success');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSegment = (id: number) => {
    confirmDelete(
      'Delete Line',
      'Are you sure you want to remove this line?',
      async () => {
        try {
          await deleteTranscriptSegment(id);
          onRefresh();
          showToast('Line deleted', 'success');
        } catch (err) {
          console.error(err);
        }
      }
    );
  };

  const handleAddSegmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    try {
      const startTimeNum = parseFloat(newStartTime) || 0;
      await addTranscriptSegment(meetingId, {
        speaker_name: newSpeaker,
        start_time: startTimeNum,
        end_time: startTimeNum + 15,
        text: newText.trim()
      });
      setShowAddModal(false);
      setNewText('');
      onRefresh();
      showToast('Line added', 'success');
    } catch (err) {
      console.error(err);
    }
  };

  const renderHighlightedText = (text: string) => {
    if (!searchQuery) return text;
    const parts = text.split(new RegExp(`(${searchQuery})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === searchQuery.toLowerCase() ? (
        <mark key={i} className="bg-[#fce7f3] dark:bg-pink-950/60 text-[#9d174d] dark:text-pink-200 px-1 rounded border border-pink-300 font-medium">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="flex flex-col h-full rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm overflow-hidden text-xs">
      {/* Header Toolbar */}
      <div className="p-3 border-b border-slate-200 dark:border-[#2b1752] bg-slate-50 dark:bg-[#0f0824] space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
            <span>Transcript</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 font-mono">
              {segments.length}
            </span>
          </h3>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-2 py-0.5 rounded-lg bg-[#7c3aed] text-white text-[10px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Line
            </button>
            <button onClick={handleCopyTranscript} className="p-1 rounded bg-white dark:bg-[#1a0f3a] border border-slate-200 text-slate-500">
              {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            </button>
            <button onClick={handleDownloadTxt} className="p-1 rounded bg-white dark:bg-[#1a0f3a] border border-slate-200 text-slate-500">
              <Download className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Search & Filter bar */}
        <div className="grid grid-cols-2 gap-1.5">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transcript..."
              className="w-full pl-7 pr-2 py-1 rounded-lg bg-white dark:bg-[#1a0f3a] border border-slate-200 text-[10px] text-slate-900 dark:text-slate-200"
            />
          </div>

          <div className="flex items-center gap-1">
            <Filter className="w-3 h-3 text-slate-400 shrink-0" />
            <select
              value={selectedSpeaker}
              onChange={(e) => setSelectedSpeaker(e.target.value)}
              className="w-full px-2 py-1 rounded-lg bg-white dark:bg-[#1a0f3a] border border-slate-200 text-[10px] text-slate-900 dark:text-slate-200"
            >
              <option value="All">All Speakers ({speakers.length})</option>
              {speakers.map((spk) => (
                <option key={spk} value={spk}>{spk}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Transcript Scroll Area matching Screenshot 2 & 4 */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredSegments.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">No transcript matching search.</div>
        ) : (
          filteredSegments.map((seg, idx) => {
            const isActive = segments.indexOf(seg) === activeSegmentIndex;
            return (
              <div
                key={seg.id || idx}
                ref={isActive ? activeRowRef : null}
                onClick={() => onSeek(seg.start_time)}
                className={`group relative p-2.5 rounded-xl transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-purple-50 dark:bg-purple-950/60 border-[#7c3aed] ring-1 ring-[#7c3aed]/30'
                    : 'bg-white dark:bg-[#120a2a]/60 border-slate-200 dark:border-[#2b1752] hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={seg.speaker_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                      alt={seg.speaker_name}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                    <span className={`text-[11px] font-bold ${isActive ? 'text-[#7c3aed]' : 'text-slate-900 dark:text-slate-200'}`}>
                      {seg.speaker_name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-medium">
                      {formatTimestamp(seg.start_time)}
                    </span>
                    {isActive && (
                      <span className="flex items-center gap-0.5 text-[9px] font-bold px-1 rounded bg-purple-100 text-[#7c3aed]">
                        <Volume2 className="w-2.5 h-2.5 animate-pulse" /> Speaking
                      </span>
                    )}
                  </div>

                  <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingSegment(seg);
                        setEditText(seg.text);
                        setEditSpeaker(seg.speaker_name);
                      }}
                      className="p-0.5 text-slate-400 hover:text-[#7c3aed]"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (seg.id) handleDeleteSegment(seg.id);
                      }}
                      className="p-0.5 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Compact Text Font Size matching screenshot 2 */}
                <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-normal font-normal">
                  {renderHighlightedText(seg.text)}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* Edit Segment Modal */}
      {editingSegment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="w-full max-w-md p-5 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 shadow-xl space-y-3">
            <h4 className="font-bold text-slate-900 text-xs">Edit Line</h4>
            <form onSubmit={handleEditSubmit} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">Speaker</label>
                <input
                  type="text"
                  value={editSpeaker}
                  onChange={(e) => setEditSpeaker(e.target.value)}
                  className="w-full px-2.5 py-1 rounded border text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">Text</label>
                <textarea
                  rows={3}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full px-2.5 py-1 rounded border text-xs"
                />
              </div>
              <div className="flex justify-end gap-1.5">
                <button type="button" onClick={() => setEditingSegment(null)} className="px-3 py-1 text-xs bg-slate-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 text-xs bg-[#7c3aed] text-white font-bold rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Segment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="w-full max-w-md p-5 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 shadow-xl space-y-3">
            <h4 className="font-bold text-slate-900 text-xs">Add Transcript Line</h4>
            <form onSubmit={handleAddSegmentSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">Speaker</label>
                  <input type="text" value={newSpeaker} onChange={(e) => setNewSpeaker(e.target.value)} className="w-full px-2.5 py-1 rounded border text-xs" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">Start Time (s)</label>
                  <input type="number" value={newStartTime} onChange={(e) => setNewStartTime(e.target.value)} className="w-full px-2.5 py-1 rounded border text-xs" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">Text</label>
                <textarea rows={3} required value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="Text spoken..." className="w-full px-2.5 py-1 rounded border text-xs" />
              </div>
              <div className="flex justify-end gap-1.5">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-3 py-1 text-xs bg-slate-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 text-xs bg-[#7c3aed] text-white font-bold rounded">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
