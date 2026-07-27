'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { globalSearch } from '@/lib/api';
import { SearchResults } from '@/lib/types';
import { Search, Video, FileText, CheckSquare, Clock, RefreshCw } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);

  const executeSearch = async (q: string) => {
    if (!q.trim()) return;
    try {
      setLoading(true);
      const data = await globalSearch(q);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) executeSearch(initialQuery);
  }, [initialQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query);
  };

  const formatTimestamp = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Search className="w-6 h-6 text-[#7c3aed]" /> Global Workspace Search
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Instant full-text search across all meeting recordings, transcript lines, and action items.
        </p>
      </div>

      {/* Main Search Input Box */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keywords, topics, participants e.g. 'architecture'..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#7c3aed] shadow-sm font-medium"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-2xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all shrink-0"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Search Workspace'}
        </button>
      </form>

      {/* Results Body */}
      {loading ? (
        <div className="py-16 text-center text-slate-400 flex flex-col items-center gap-2">
          <RefreshCw className="w-6 h-6 animate-spin text-[#7c3aed]" />
          <p className="text-xs font-medium">Searching workspace index...</p>
        </div>
      ) : results ? (
        <div className="space-y-8">
          {/* Section 1: Meetings */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Video className="w-4 h-4 text-[#7c3aed]" /> Meetings ({results.meetings.length})
            </h3>
            {results.meetings.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No matching meeting titles found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {results.meetings.map((m) => (
                  <Link
                    key={m.id}
                    href={`/meetings/${m.id}`}
                    className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] hover:border-[#7c3aed] transition-all shadow-sm group"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-[#7c3aed] transition-colors">
                        {m.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-mono">{m.date}</span>
                    </div>
                    {m.overview_summary && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{m.overview_summary}</p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Section 2: Transcript Segments */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-purple-600" /> Transcript Segments ({results.transcripts.length})
            </h3>
            {results.transcripts.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No matching transcript lines found.</p>
            ) : (
              <div className="space-y-2">
                {results.transcripts.map((t) => (
                  <Link
                    key={t.id}
                    href={`/meetings/${t.meeting_id}`}
                    className="block p-3.5 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] hover:border-[#7c3aed] transition-all shadow-sm group"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-slate-900 dark:text-slate-200 group-hover:text-[#7c3aed]">
                        {t.speaker_name}
                      </span>
                      <span className="font-mono text-[11px] text-[#7c3aed] font-semibold flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {formatTimestamp(t.start_time)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">"{t.text}"</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Section 3: Action Items */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-emerald-600" /> Action Items ({results.action_items.length})
            </h3>
            {results.action_items.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No matching action items found.</p>
            ) : (
              <div className="space-y-2">
                {results.action_items.map((a) => (
                  <Link
                    key={a.id}
                    href={`/meetings/${a.meeting_id}`}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] hover:border-[#7c3aed] transition-all shadow-sm"
                  >
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-200">{a.text}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.completed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {a.completed ? 'Completed' : 'Pending'}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading search interface...</div>}>
      <SearchContent />
    </Suspense>
  );
}
