'use client';

import React from 'react';
import { Layers, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

export default function IntegrationsPage() {
  const upcomingIntegrations = [
    { name: 'Zoom Video Communications', cat: 'Video Conferencing', status: 'Coming Soon' },
    { name: 'Google Meet & Calendar', cat: 'Video Conferencing', status: 'Coming Soon' },
    { name: 'Salesforce CRM', cat: 'Sales & CRM', status: 'Coming Soon' },
    { name: 'HubSpot CRM', cat: 'Sales & CRM', status: 'Coming Soon' },
    { name: 'Slack Workspace Sync', cat: 'Collaboration', status: 'Coming Soon' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-6 h-6 text-[#7c3aed]" /> Integrations & Apps
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Connect Fireflies to your favorite video conferencing tools and CRMs.
        </p>
      </div>

      {/* Coming Soon Feature Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm text-center space-y-3">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#7c3aed]">
          <Clock className="w-6 h-6" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-extrabold border border-purple-200">
          COMING SOON
        </span>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Third-Party App Integrations</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          Automatic sync for Zoom, Google Meet, Salesforce, and Slack is currently in private beta and will be available in the next release.
        </p>
      </div>

      {/* List of Integrations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {upcomingIntegrations.map((item) => (
          <div key={item.name} className="p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] space-y-2 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase">{item.cat}</span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</h3>
            <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
