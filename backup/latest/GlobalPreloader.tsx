'use client';

import { useEffect, useState } from 'react';

const KINETIC_PHRASES = [
  'INITIALIZING HYBRID POWER UNIT...',
  'CALIBRATING AERO TELEMETRY...',
  'OPTIMIZING CHASSIS DYNAMICS...',
  'SYNCHRONIZING RACE ENGINE...',
  'SCUDERIA F1 CHAMPIONSHIP...',
  'LIGHTS OUT AND AWAY WE GO!'
];

interface GlobalPreloaderProps {
  onComplete?: () => void;
}

export default function GlobalPreloader({ onComplete }: GlobalPreloaderProps) {
  const [loadProgress, setLoadProgress] = useState(0);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lightsOut, setLightsOut] = useState(false);

  // Active light count (1 to 5 lights turn on sequentially every 20%)
  const activeLights = Math.min(5, Math.floor(loadProgress / 20));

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
          // Trigger Lights Out sequence!
          setTimeout(() => {
            setLightsOut(true);
            setTimeout(() => {
              setIsDone(true);
              if (onComplete) onComplete();
            }, 400);
          }, 300);
        }
      };

      img.onerror = () => {
        loadedCount++;
        const pct = Math.floor((loadedCount / totalFrames) * 100);
        setLoadProgress(pct);
        if (loadedCount === totalFrames) {
          setTimeout(() => {
            setLightsOut(true);
            setTimeout(() => {
              setIsDone(true);
              if (onComplete) onComplete();
            }, 400);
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
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-between py-8 md:py-12 px-6 select-none overflow-hidden"
      style={{
        transform: isDone ? 'translateY(-100%)' : 'translateY(0%)',
        transition: 'transform 1.2s cubic-bezier(0.76, 0, 0.24, 1)',
        willChange: 'transform',
      }}
    >
      {/* Top Brand Header - Object Sans Black Slanted */}
      <div className="flex flex-col items-center gap-1 text-center z-10 pt-2">
        <span className="font-racing text-zinc-400 text-sm md:text-base tracking-widest">
          Scuderia <span className="text-white">F1</span>
        </span>
        <h1 className="font-racing text-4xl md:text-6xl lg:text-7xl tracking-tight text-white drop-shadow-2xl">
          Championship Racing Team
        </h1>
      </div>

      {/* Prominent Large F1 Car Centerpiece */}
      <div className="relative w-full max-w-6xl h-[380px] md:h-[520px] lg:h-[600px] flex flex-col items-center justify-center my-auto z-10">
        <img
          src="/frames_hero/frame_000000.jpg"
          alt="F1 Car Centerpiece"
          className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
        />
      </div>

      {/* Bottom Controls: F1 5-Light Start Traffic Gantry & Kinetic Telemetry */}
      <div className="w-full max-w-2xl flex flex-col items-center gap-5 z-10 pb-4">
        
        {/* Kinetic Telemetry Header */}
        <div className="h-6 flex items-center justify-center">
          <span
            key={currentPhraseIndex}
            className="text-xs md:text-sm font-mono uppercase tracking-[0.25em] text-[rgb(231,0,11)] font-semibold transition-all duration-150 animate-fade-in"
          >
            {lightsOut ? 'LIGHTS OUT AND AWAY WE GO!' : KINETIC_PHRASES[currentPhraseIndex]}
          </span>
        </div>

        {/* F1 5-Light Race Start Traffic Gantry */}
        <div className="flex items-center justify-center gap-3 md:gap-5 bg-zinc-950/90 border border-white/10 px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-md">
          {[1, 2, 3, 4, 5].map((lightNum) => {
            const isLit = !lightsOut && activeLights >= lightNum;
            return (
              <div key={lightNum} className="flex flex-col gap-2 bg-black border border-zinc-800 p-2 rounded-xl">
                {/* Top Red Light Bulb */}
                <div
                  className={`w-6 h-6 md:w-8 md:h-8 rounded-full border border-zinc-700 transition-all duration-200 ${
                    isLit
                      ? 'bg-[rgb(231,0,11)] shadow-[0_0_25px_rgba(231,0,11,1)] scale-105'
                      : 'bg-zinc-900/60'
                  }`}
                />
                {/* Bottom Red Light Bulb */}
                <div
                  className={`w-6 h-6 md:w-8 md:h-8 rounded-full border border-zinc-700 transition-all duration-200 ${
                    isLit
                      ? 'bg-[rgb(231,0,11)] shadow-[0_0_25px_rgba(231,0,11,1)] scale-105'
                      : 'bg-zinc-900/60'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Progress Telemetry Counter */}
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-400 uppercase tracking-widest">
          <span>Grid Telemetry</span>
          <span className="text-white font-bold text-sm">{loadProgress}%</span>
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

