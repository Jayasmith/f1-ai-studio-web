'use client';

export default function F1Logo({ className = 'h-14 md:h-18 w-auto' }: { className?: string }) {
  return (
    <img
      src="/f1_official_logo.png"
      alt="Formula 1 Logo"
      className={`object-contain drop-shadow-[0_0_10px_rgba(231,0,11,0.8)] transition-transform hover:scale-105 ${className}`}
    />
  );
}
