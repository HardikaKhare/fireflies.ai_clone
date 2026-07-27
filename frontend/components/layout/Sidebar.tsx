'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Video,
  UploadCloud,
  Layers,
  BarChart3,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import FirefliesLogo from '@/components/common/FirefliesLogo';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(true);
  const pathname = usePathname();

  // Section 1: Core Navigation
  const section1 = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Meetings', href: '/meetings', icon: Video },
    { name: 'Uploads', href: '/uploads', icon: UploadCloud },
  ];

  // Section 2: Tools & Analytics
  const section2 = [
    { name: 'Integrations', href: '/integrations', icon: Layers },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  ];

  // Section 3: Workspace & Settings
  const section3 = [
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const renderNavGroup = (items: typeof section1) => (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              collapsed ? 'justify-center' : ''
            } ${
              isActive
                ? 'bg-[#384766] text-white font-extrabold shadow-sm'
                : 'hover:bg-[#34425e] text-slate-300 hover:text-white'
            }`}
            title={collapsed ? item.name : undefined}
          >
            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-purple-300' : 'text-slate-400'}`} />
            {!collapsed && <span>{item.name}</span>}
            {isActive && !collapsed && (
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#7c3aed] rounded-l-full" />
            )}
          </Link>
        );
      })}
    </div>
  );

  return (
    <aside
      className={`relative flex flex-col h-screen border-r border-[#384766] bg-[#2a3652] text-slate-200 transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-14' : 'w-52'
      }`}
      suppressHydrationWarning
    >
      {/* Brand Header */}
      <div className={`flex items-center justify-between h-14 px-3 border-b border-[#384766] ${collapsed ? 'justify-center' : ''}`}>
        <Link href="/" className="overflow-hidden">
          <FirefliesLogo collapsed={collapsed} />
        </Link>

        {/* Collapse Button */}
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1 rounded-lg bg-[#34425e] text-slate-300 hover:text-white transition-colors"
            title="Collapse sidebar"
            suppressHydrationWarning
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Main Navigation with Divider Lines matching Image 2 */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-2">
        {/* Section 1 */}
        {renderNavGroup(section1)}

        {/* Divider Line 1 */}
        <div className="my-2 border-t border-[#384766]" />

        {/* Section 2 */}
        {renderNavGroup(section2)}

        {/* Divider Line 2 */}
        <div className="my-2 border-t border-[#384766]" />

        {/* Section 3 */}
        {renderNavGroup(section3)}
      </div>

      {/* Expand Button when minimised at bottom */}
      {collapsed && (
        <div className="p-2 border-t border-[#384766] flex justify-center">
          <button
            onClick={() => setCollapsed(false)}
            className="p-1.5 rounded-xl bg-[#34425e] text-slate-300 hover:text-white transition-colors"
            title="Expand sidebar"
            suppressHydrationWarning
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </aside>
  );
}
