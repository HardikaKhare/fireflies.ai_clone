'use client';

import React from 'react';

interface FirefliesLogoProps {
  collapsed?: boolean;
  className?: string;
}

export default function FirefliesLogo({ collapsed = false, className = '' }: FirefliesLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Fireflies.ai Logo: Smaller Pointed Squares, Elongated Curved Rectangles */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* 1. Smaller Pointed Top-Left Square */}
        <rect x="2" y="2" width="10" height="10" fill="#7C3AED" />

        {/* 2. Elongated Right Rectangle with Top-Right Curved Edge */}
        <path d="M14 2H24C28.4183 2 32 5.58172 32 10V12H14V2Z" fill="#D946EF" />

        {/* 3. Elongated Bottom Rectangle with Bottom-Left Curved Edge */}
        <path d="M2 14H12V32H8C4.68629 32 2 29.3137 2 26V14Z" fill="#EC4899" />

        {/* 4. Smaller Pointed Bottom-Right Square */}
        <rect x="14" y="14" width="10" height="10" fill="#BE185D" />
      </svg>

      {!collapsed && (
        <span className="font-extrabold tracking-tight text-xl text-[#0f172a] dark:text-white flex items-center font-sans">
          fireflies<span className="text-[#7C3AED]">.ai</span>
        </span>
      )}
    </div>
  );
}
