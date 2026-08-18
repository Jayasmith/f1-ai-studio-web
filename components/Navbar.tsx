'use client';

import { useEffect, useState } from 'react';
import F1Logo from '@/components/F1Logo';

const NAV_ITEMS = [
  { name: 'Teams', href: '#teams' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Drivers', href: '#drivers' },
  { name: 'Circuits', href: '#circuits' },
  { name: 'Rankings', href: '#rankings' },
  { name: 'Pit Strategy', href: '#pit-strategy' }
];

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Sequential Telemetry Light-Chase Interval (0 to 5 = Green Light, 6 = All Off)
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 7);
    }, 420);

    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-5 px-6 md:px-12 flex items-center justify-between backdrop-blur-md bg-black/40 border-b border-white/5 text-white select-none">
      {/* Left: Official F1 Logo - Extra Prominent Size */}
      <div className="flex items-center cursor-pointer">
        <F1Logo className="h-14 md:h-18 w-auto" />
      </div>

      {/* Center: Sequential F1 Telemetry Navigation Links - Object Sans Black Slanted */}
      <div className="hidden md:flex items-center gap-6 lg:gap-10 text-sm tracking-wider">
        {NAV_ITEMS.map((item, idx) => {
          // Cumulative red light sequence: items turn red one by one and stay red until all 6 are lit, then turn off at step 6
          const isRedLit = activeIndex <= 5 && idx <= activeIndex;
          return (
            <a
              key={item.name}
              href={item.href}
              className={`font-racing transition-all duration-200 cursor-pointer hover:!text-[rgb(231,0,11)] hover:drop-shadow-[0_0_14px_rgba(231,0,11,1)] active:!text-[rgb(231,0,11)] ${
                isRedLit
                  ? 'text-[rgb(231,0,11)] drop-shadow-[0_0_12px_rgba(231,0,11,0.9)] scale-105'
                  : 'text-zinc-400'
              }`}
            >
              {item.name}
            </a>
          );
        })}
      </div>

      {/* Right: Red 2026 Text - Object Sans Black Slanted */}
      <div className="flex items-center justify-end">
        <span className="font-racing text-[rgb(231,0,11)] text-base md:text-lg tracking-widest drop-shadow-[0_0_8px_rgba(231,0,11,0.6)]">
          2026
        </span>
      </div>
    </nav>
  );
}


