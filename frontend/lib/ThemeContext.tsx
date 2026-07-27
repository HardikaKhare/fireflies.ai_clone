'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');

  // Enforce Light Theme default on initial load
  useEffect(() => {
    // ALWAYS remove 'dark' class on initial mount to guarantee light theme default
    const saved = localStorage.getItem('fireflies_user_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setThemeState('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setThemeState('light');
      localStorage.setItem('fireflies_user_theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    if (isCurrentlyDark) {
      document.documentElement.classList.remove('dark');
      setThemeState('light');
      localStorage.setItem('fireflies_user_theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      setThemeState('dark');
      localStorage.setItem('fireflies_user_theme', 'dark');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
