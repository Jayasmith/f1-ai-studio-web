'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';

interface WaterFlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  forceActive?: boolean;
}

export default function WaterFlowButton({
  children,
  onClick,
  className = '',
  forceActive = false,
}: WaterFlowButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  const isActive = isHovered || isPressed || forceActive || isScrolledPast;

  useEffect(() => {
    const handleScroll = () => {
      // If forceActive prop is explicitly used by parent (e.g. Hero), let parent control scroll activation
      if (!buttonRef.current || forceActive) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;

      // Trigger liquid fill only when user has scrolled down into the section
      if (window.scrollY > 250 && rect.top <= windowH * 0.6 && rect.bottom >= 0) {
        setIsScrolledPast(true);
      } else {
        setIsScrolledPast(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [forceActive]);

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className={`group relative overflow-hidden rounded-full px-8 py-3.5 font-semibold text-sm transition-colors duration-500 select-none ${
        isActive
          ? 'text-white'
          : 'text-black bg-white'
      } ${className}`}
    >
      {/* Base White Layer */}
      <span className="absolute inset-0 bg-white z-0" />

      {/* Red Liquid Container with Rising Fill & Animated Wave Surface */}
      <div
        className={`absolute inset-0 z-10 pointer-events-none transition-all duration-700 ease-out ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: isActive ? 'translateY(0%)' : 'translateY(200%)',
        }}
      >
        {/* Main Red Liquid Body rgb(231, 0, 11) */}
        <span className="absolute inset-0 bg-[rgb(231,0,11)]" />

        {/* Animated Undulating Wave Surface on Top Edge */}
        <div className="absolute -top-4 left-0 w-[200%] h-5 pointer-events-none overflow-hidden animate-water-wave opacity-90">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-full fill-[rgb(231,0,11)]"
          >
            <path d="M0,0 C150,80 350,-40 500,40 C650,110 900,-20 1200,40 L1200,120 L0,120 Z" />
          </svg>
        </div>
      </div>

      {/* Button Content Label */}
      <span className="relative z-20 transition-colors duration-300 font-semibold tracking-wide flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Wave animation CSS */}
      <style jsx>{`
        @keyframes waterWave {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-water-wave {
          animation: waterWave 3s linear infinite;
        }
      `}</style>
    </button>
  );
}

