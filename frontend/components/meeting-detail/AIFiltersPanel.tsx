'use client';

import React, { useState } from 'react';
import { Search, Sparkles, MessageSquare, CheckSquare, Calendar, BarChart, Smile, Meh, Frown, Bot, Send } from 'lucide-react';
import { askAI } from '@/lib/api';

interface AIFiltersPanelProps {
  meetingId?: number;
  onFilterClick?: (tag: string) => void;
}

export default function AIFiltersPanel({ meetingId, onFilterClick }: AIFiltersPanelProps) {
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState<Array<{ q: string; a: string }>>([]);
  const [loading, setLoading] = useState(false);

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    const q = question.trim();
    setQuestion('');
    setLoading(true);

    if (meetingId) {
      try {
        const res = await askAI(meetingId, q);
        setAnswers(prev => [...prev, { q, a: res.answer }]);
      } catch (err) {
        setAnswers(prev => [...prev, { q, a: 'Error querying meeting context.' }]);
      } finally {
        setLoading(false);
      }
    } else {
      setTimeout(() => {
        setAnswers(prev => [...prev, { q, a: 'AskFred AI analyzed transcript context.' }]);
        setLoading(false);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col h-full p-3 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] space-y-3.5 overflow-y-auto text-[11px]">
      {/* AskFred Dropdown Trigger from screenshot */}
      <div className="p-2 rounded-xl bg-purple-100/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-2">
        <div className="flex items-center justify-between font-bold text-[#7c3aed] text-[11px]">
          <span className="flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> AskFred</span>
          <span className="text-[9px] text-purple-600">AI Assistant</span>
        </div>

        {answers.map((item, idx) => (
          <div key={idx} className="space-y-0.5 p-2 rounded-lg bg-white dark:bg-[#120a2a] border border-purple-100 text-[10px]">
            <p className="font-bold text-[#7c3aed]">Q: {item.q}</p>
            <p className="text-slate-700 dark:text-slate-300">{item.a}</p>
          </div>
        ))}

        <form onSubmit={handleAskSubmit} className="relative">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask Fred a question..."
            className="w-full pl-2.5 pr-7 py-1 rounded-lg bg-white dark:bg-[#1a0f3a] border border-purple-200 text-[10px] text-slate-900 dark:text-slate-200 focus:outline-none focus:border-[#7c3aed]"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-[#7c3aed] hover:text-[#6d28d9]"
          >
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>

      {/* AI Filters matching Screenshot 2 */}
      <div className="space-y-2">
        <h4 className="font-extrabold text-[10px] uppercase tracking-wider text-slate-400">
          AI Filters
        </h4>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => onFilterClick?.('Questions')}
            className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 text-amber-900 dark:text-amber-300 flex items-center justify-between font-bold hover:scale-105 transition-transform"
          >
            <span>Questions</span>
            <span className="px-1.5 py-0.2 rounded bg-amber-200/60 text-[9px]">19</span>
          </button>

          <button
            onClick={() => onFilterClick?.('Tasks')}
            className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/40 text-purple-900 dark:text-purple-300 flex items-center justify-between font-bold hover:scale-105 transition-transform"
          >
            <span>Tasks</span>
            <span className="px-1.5 py-0.2 rounded bg-purple-200/60 text-[9px]">12</span>
          </button>

          <button
            onClick={() => onFilterClick?.('Dates & Times')}
            className="p-2 rounded-xl bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-800/40 text-pink-900 dark:text-pink-300 flex items-center justify-between font-bold hover:scale-105 transition-transform"
          >
            <span>Dates & Times</span>
            <span className="px-1.5 py-0.2 rounded bg-pink-200/60 text-[9px]">7</span>
          </button>

          <button
            onClick={() => onFilterClick?.('Metrics')}
            className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-300 flex items-center justify-between font-bold hover:scale-105 transition-transform"
          >
            <span>Metrics</span>
            <span className="px-1.5 py-0.2 rounded bg-emerald-200/60 text-[9px]">10</span>
          </button>
        </div>
      </div>

      {/* Sentiment Filters matching Screenshot 2 */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-[#2b1752]">
        <h4 className="font-extrabold text-[10px] uppercase tracking-wider text-slate-400">
          Sentiment Filters
        </h4>
        <div className="space-y-1">
          <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 text-slate-700 dark:text-slate-300">
            <span>Neutral</span>
            <span className="font-mono font-bold text-slate-900 dark:text-white">37%</span>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-900 dark:text-emerald-300">
            <span className="font-bold">Positive</span>
            <span className="font-mono font-bold">58%</span>
          </div>
          <div className="flex items-center justify-between p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-900 dark:text-rose-300">
            <span className="font-bold">Negative</span>
            <span className="font-mono font-bold">5%</span>
          </div>
        </div>
      </div>

      {/* Speakers Breakdown matching Screenshot 2 */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-[#2b1752]">
        <div className="flex justify-between text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
          <span>Speakers</span>
          <div className="space-x-2">
            <span>WPM</span>
            <span>Talk Time</span>
          </div>
        </div>

        <div className="space-y-1 text-[10px]">
          <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200">
            <span className="font-bold text-slate-900 dark:text-white">Ayush Kudesia</span>
            <div className="flex items-center gap-3 font-mono">
              <span className="text-slate-600">193</span>
              <span className="text-[#7c3aed] font-bold">65%</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200">
            <span className="font-bold text-slate-900 dark:text-white">Sam Udotong</span>
            <div className="flex items-center gap-3 font-mono">
              <span className="text-slate-600">174</span>
              <span className="text-purple-500 font-bold">35%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
