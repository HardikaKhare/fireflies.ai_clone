'use client';

import React, { useState } from 'react';
import { ActionItem, KeyTopic, MeetingDetail } from '@/lib/types';
import {
  Sparkles,
  CheckSquare,
  Square,
  Clock,
  ListTodo,
  Plus,
  Trash2,
  Edit2,
  Bot,
  Send,
  User,
  FileText
} from 'lucide-react';
import { addActionItem, updateActionItem, deleteActionItem, askAI } from '@/lib/api';
import { useToast } from '@/lib/ToastContext';

interface SummaryPanelProps {
  meeting: MeetingDetail;
  onSeek: (time: number) => void;
  onRefresh: () => void;
}

export default function SummaryPanel({ meeting, onSeek, onRefresh }: SummaryPanelProps) {
  const [activeTab, setActiveTab] = useState<'thread' | 'bullets' | 'actions' | 'ai'>('thread');
  const [commentText, setCommentText] = useState('');
  const { showToast, confirmDelete } = useToast();

  // Action Item State
  const [showAddAction, setShowAddAction] = useState(false);
  const [newActionText, setNewActionText] = useState('');
  const [newActionAssignee, setNewActionAssignee] = useState('Hardika Khare');

  const handleToggleComplete = async (item: ActionItem) => {
    if (!item.id) return;
    try {
      await updateActionItem(item.id, { completed: !item.completed });
      onRefresh();
      showToast(item.completed ? 'Task active' : 'Task completed!', 'success');
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddActionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActionText.trim()) return;
    try {
      await addActionItem(meeting.id, {
        text: newActionText.trim(),
        assignee: newActionAssignee,
        completed: false,
        priority: 'High'
      });
      setNewActionText('');
      setShowAddAction(false);
      onRefresh();
      showToast('Action item added', 'success');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAction = (id: number) => {
    confirmDelete(
      'Delete Task',
      'Are you sure you want to remove this action item?',
      async () => {
        try {
          await deleteActionItem(id);
          onRefresh();
          showToast('Task deleted', 'success');
        } catch (err) {
          console.error(err);
        }
      }
    );
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    showToast('Comment posted to meeting thread!', 'success');
    setCommentText('');
  };

  return (
    <div className="flex flex-col h-full rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm overflow-hidden text-xs">
      {/* Header Tabs matching Screenshot 2: Thread - 4 | Video | Soundbites - 2 | Transcript */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200 dark:border-[#2b1752] bg-slate-50 dark:bg-[#0f0824]">
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 overflow-x-auto">
          <button
            onClick={() => setActiveTab('thread')}
            className={`pb-1 border-b-2 transition-all shrink-0 ${
              activeTab === 'thread'
                ? 'border-[#7c3aed] text-[#7c3aed] font-extrabold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Thread - {meeting.key_topics?.length || 4}
          </button>

          <button
            onClick={() => setActiveTab('bullets')}
            className={`pb-1 border-b-2 transition-all shrink-0 ${
              activeTab === 'bullets'
                ? 'border-[#7c3aed] text-[#7c3aed] font-extrabold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Key Topics
          </button>

          <button
            onClick={() => setActiveTab('actions')}
            className={`pb-1 border-b-2 transition-all shrink-0 ${
              activeTab === 'actions'
                ? 'border-[#7c3aed] text-[#7c3aed] font-extrabold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Action Items ({meeting.action_items?.length || 0})
          </button>
        </div>
      </div>

      {/* Tab Body with Compact Font Sizes */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-[11px]">
        {activeTab === 'thread' && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 font-extrabold text-slate-900 dark:text-white text-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#7c3aed]" />
              <span>Overview:</span>
            </div>

            <ul className="space-y-2 list-disc pl-4 text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              <li>
                {meeting.overview_summary || 'Ayush Kudesia and Sam Udotong discussed personal matters and annual performance review target metrics.'}
              </li>
              <li>
                They touch upon medical leave concerns, team building strategies, and workload balance priorities.
              </li>
              <li>
                Key deliverables include updating team workflow targets before the end of the sprint.
              </li>
            </ul>

            {/* Attendees breakdown */}
            <div className="pt-3 border-t border-slate-100 dark:border-[#2b1752] space-y-2">
              <h4 className="font-bold text-[10px] text-slate-400 uppercase tracking-wider">
                Meeting Attendees ({meeting.participants?.length || 0})
              </h4>
              <div className="space-y-1">
                {meeting.participants?.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200">
                    <div className="flex items-center gap-2">
                      <img src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} className="w-5 h-5 rounded-full object-cover" />
                      <span className="font-bold text-slate-900 dark:text-slate-200 text-[11px]">{p.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{p.role || 'Member'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bullets' && (
          <div className="space-y-2">
            {meeting.key_topics?.map((kt) => (
              <div key={kt.id} className="p-3 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white text-xs">{kt.topic}</span>
                  <button
                    onClick={() => onSeek(kt.timestamp)}
                    className="text-[10px] font-mono font-bold text-[#7c3aed] bg-purple-100 px-2 py-0.5 rounded"
                  >
                    {Math.floor(kt.timestamp / 60)}:{(kt.timestamp % 60).toString().padStart(2, '0')}
                  </button>
                </div>
                {kt.summary && <p className="text-[11px] text-slate-600 dark:text-slate-300">{kt.summary}</p>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Action Items</h4>
              <button
                onClick={() => setShowAddAction(!showAddAction)}
                className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded bg-[#7c3aed] text-white"
              >
                <Plus className="w-3 h-3" /> Add Task
              </button>
            </div>

            {showAddAction && (
              <form onSubmit={handleAddActionSubmit} className="p-2.5 rounded-xl bg-slate-50 border border-purple-300 space-y-2">
                <input
                  type="text"
                  required
                  value={newActionText}
                  onChange={(e) => setNewActionText(e.target.value)}
                  placeholder="Task description..."
                  className="w-full px-2.5 py-1 rounded bg-white border border-slate-200 text-xs"
                />
                <div className="flex justify-end gap-1.5">
                  <button type="button" onClick={() => setShowAddAction(false)} className="px-2 py-0.5 text-[10px] bg-slate-200 rounded">Cancel</button>
                  <button type="submit" className="px-2.5 py-0.5 text-[10px] bg-[#7c3aed] text-white font-bold rounded">Save</button>
                </div>
              </form>
            )}

            {meeting.action_items?.map((item) => (
              <div key={item.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 flex items-start gap-2.5">
                <button onClick={() => handleToggleComplete(item)} className="mt-0.5 text-slate-400">
                  {item.completed ? <CheckSquare className="w-3.5 h-3.5 text-emerald-600" /> : <Square className="w-3.5 h-3.5" />}
                </button>
                <div className="flex-1">
                  <p className={`text-[11px] font-semibold ${item.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-200'}`}>
                    {item.text}
                  </p>
                  <span className="text-[9px] text-slate-500 font-mono">{item.assignee}</span>
                </div>
                <button onClick={() => item.id && handleDeleteAction(item.id)} className="text-slate-400 hover:text-rose-600">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Comment Input Bar matching Screenshot 2 */}
      <form onSubmit={handleCommentSubmit} className="p-2.5 border-t border-slate-200 dark:border-[#2b1752] bg-slate-50 dark:bg-[#0f0824] flex items-center gap-2">
        <span className="text-[10px] font-mono text-purple-600 font-bold px-1.5 py-0.5 rounded bg-purple-100">02:15</span>
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Make a comment..."
          className="flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1a0f3a] border border-slate-200 text-[11px] text-slate-900 dark:text-slate-200 focus:outline-none focus:border-[#7c3aed]"
        />
        <button type="submit" className="p-1.5 rounded-lg bg-[#7c3aed] text-white">
          <Send className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
}
