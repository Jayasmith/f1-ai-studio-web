'use client';
import { Trophy } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-5 px-6 md:px-12 flex items-center justify-between backdrop-blur-md bg-black/40 border-b border-white/5 text-white">
      {/* Left: Trophy Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <Trophy className="w-6 h-6 text-white stroke-[1.5]" />
      </div>

      {/* Center: F1 Navigation Links */}
      <div className="hidden md:flex items-center gap-8 lg:gap-12 text-xs uppercase tracking-widest font-medium text-zinc-300">
        <a href="#teams" className="hover:text-white transition-colors">Teams</a>
        <a href="#schedule" className="hover:text-white transition-colors">Schedule</a>
        <a href="#drivers" className="hover:text-white transition-colors">Drivers</a>
        <a href="#circuits" className="hover:text-white transition-colors">Circuits</a>
        <a href="#rankings" className="hover:text-white transition-colors">Rankings</a>
        <a href="#pit-strategy" className="hover:text-white transition-colors">Pit Strategy</a>
      </div>

      {/* Right: Action or Badge */}
      <div className="flex items-center justify-end">
        <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/20 text-zinc-300 bg-white/5">
          2026 Season
        </span>
      </div>
    </nav>
  );
}

