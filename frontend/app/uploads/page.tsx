'use client';

import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { createMeeting } from '@/lib/api';
import { useToast } from '@/lib/ToastContext';
import { useRouter } from 'next/navigation';

export default function UploadsPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Product & Engineering');
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !rawText.trim()) return;

    try {
      setLoading(true);
      const meeting = await createMeeting({
        title: title.trim(),
        category,
        duration: '25m 00s',
        raw_transcript: rawText.trim(),
        participants: [
          { name: 'Hardika Khare', role: 'Host', email: 'hardika@fireflies.ai' },
          { name: 'Sarah Chen', role: 'Product Lead', email: 'sarah@fireflies.ai' }
        ]
      });
      showToast('Transcript uploaded & processed successfully!', 'success');
      router.push(`/meetings/${meeting.id}`);
    } catch (err) {
      console.error(err);
      showToast('Failed to process upload', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <UploadCloud className="w-6 h-6 text-[#7c3aed]" /> Upload Meeting Audio or Transcript
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Upload audio files (.mp3, .mp4, .m4a) or paste raw text transcript to generate Fireflies AI summaries and action items.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm space-y-6">
        {/* Dropzone mock */}
        <div className="p-8 text-center rounded-2xl border-2 border-dashed border-purple-300 dark:border-purple-800/60 bg-purple-50/50 dark:bg-purple-950/20 space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 text-[#7c3aed]">
            <UploadCloud className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Drag & drop audio or video file</h3>
          <p className="text-xs text-slate-500">Supports MP3, MP4, WAV, M4A up to 500MB</p>
          <span className="inline-block text-xs font-bold text-[#7c3aed] bg-white dark:bg-[#120a2a] px-3 py-1.5 rounded-xl border border-purple-200">
            Browse File
          </span>
        </div>

        {/* Or Paste Raw Text Form */}
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <FileText className="w-4 h-4 text-[#7c3aed]" /> Or Paste Raw Meeting Transcript
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Meeting Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Q3 Roadmap Review"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-[#7c3aed]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-[#7c3aed]"
              >
                <option value="Product & Engineering">Product & Engineering</option>
                <option value="Design & UX">Design & UX</option>
                <option value="Customer Success">Customer Success</option>
                <option value="Sales & Business">Sales & Business</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Transcript Text</label>
            <textarea
              rows={6}
              required
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Hardika: We need to finalize the product requirements before Friday...&#10;Sarah: Agreed, I'll update the design system specs today."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-[#7c3aed]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
          >
            <Sparkles className="w-4 h-4" /> {loading ? 'Processing with AI...' : 'Process Transcript'}
          </button>
        </form>
      </div>
    </div>
  );
}
