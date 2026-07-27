import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { ThemeProvider } from '@/lib/ThemeContext';
import { ToastProvider } from '@/lib/ToastContext';

export const metadata: Metadata = {
  title: 'Fireflies.ai - AI Meeting Assistant & Transcription Platform',
  description: 'Transcribe, summarize, search, and analyze your voice conversations automatically.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body className="flex h-screen bg-slate-50 dark:bg-[#090518] text-slate-900 dark:text-slate-100 overflow-hidden" suppressHydrationWarning>
        <ThemeProvider>
          <ToastProvider>
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
              <Navbar />
              <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#090518] p-6">
                {children}
              </main>
            </div>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
