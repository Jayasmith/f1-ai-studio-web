'use client';

import { useEffect, useState } from 'react';

const KINETIC_PHRASES = [
  'INITIALIZING HYBRID POWER UNIT...',
  'CALIBRATING AERO TELEMETRY...',
  'OPTIMIZING CHASSIS DYNAMICS...',
  'LOADING RACE DATASETS...',
  'SCUDERIA F1 TEAM...',
  'WELCOME TO THE GRID'
];

interface GlobalPreloaderProps {
  onComplete?: () => void;
}

export default function GlobalPreloader({ onComplete }: GlobalPreloaderProps) {
  const [loadProgress, setLoadProgress] = useState(0);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // 1. Fast kinetic typography cycling
    const textInterval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % KINETIC_PHRASES.length);
    }, 220);

    // 2. Preload F1 Hero Sequence Frames
    const totalFrames = 192;
    let loadedCount = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(6, '0');
      img.src = `/frames_hero/frame_${frameNum}.jpg`;

      img.onload = () => {
        loadedCount++;
        const pct = Math.floor((loadedCount / totalFrames) * 100);
        setLoadProgress(pct);

        if (loadedCount === totalFrames) {
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 300);
        }
      };

      img.onerror = () => {
        loadedCount++;
        const pct = Math.floor((loadedCount / totalFrames) * 100);
        setLoadProgress(pct);
        if (loadedCount === totalFrames) {
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 300);
        }
      };
    }

    return () => clearInterval(textInterval);
  }, [onComplete]);

  // Remove component from DOM tree after curtain lift finishes
  useEffect(() => {
    if (isDone) {
      const timer = setTimeout(() => {
        setIsHidden(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isDone]);

  if (isHidden) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-between py-12 md:py-16 px-6 select-none overflow-hidden"
      style={{
        transform: isDone ? 'translateY(-100%)' : 'translateY(0%)',
        transition: 'transform 1.2s cubic-bezier(0.76, 0, 0.24, 1)',
        willChange: 'transform',
      }}
    >
      {/* Top Brand Header */}
      <div className="flex flex-col items-center gap-1 text-center z-10 pt-4">
        <span className="text-xs uppercase font-mono tracking-widest text-zinc-500">
          SCUDERIA <span className="font-bold text-white">F1</span>
        </span>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          Championship Racing Team
        </h2>
      </div>

      {/* Centerpiece Container: Frame 000000 F1 Render */}
      <div className="relative w-full max-w-4xl h-[300px] md:h-[450px] flex flex-col items-center justify-center my-auto z-10">
        <img
          src="/frames_hero/frame_000000.jpg"
          alt="F1 Car Preview"
          className="w-full h-full object-contain drop-shadow-2xl opacity-90"
        />

        {/* Kinetic Typography Flashing Banner */}
        <div className="mt-6 h-8 flex items-center justify-center">
          <span
            key={currentPhraseIndex}
            className="text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-[rgb(231,0,11)] font-semibold transition-all duration-150 animate-fade-in"
          >
            {KINETIC_PHRASES[currentPhraseIndex]}
          </span>
        </div>
      </div>

      {/* Bottom Progress Bar & Percentage Counter */}
      <div className="w-full max-w-md flex flex-col items-center gap-3 z-10 pb-4">
        <div className="w-full flex justify-between items-center text-xs font-mono text-zinc-400 uppercase tracking-widest">
          <span>Loading Telemetry</span>
          <span className="text-white font-bold">{loadProgress}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-[rgb(231,0,11)] transition-all duration-150 ease-out shadow-[0_0_10px_rgba(231,0,11,0.8)]"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
      </div>

      {/* Kinetic Text Animation Keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.15s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
