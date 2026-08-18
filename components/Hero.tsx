'use client';
import { useEffect, useRef, useState } from 'react';
import WaterFlowButton from '@/components/WaterFlowButton';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isCarFacingFront, setIsCarFacingFront] = useState(false);
  const currentFrameRef = useRef(0);
  const frameCount = 192; // 000000 to 000191

  useEffect(() => {
    // Preload all 192 F1 frames
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(6, '0');
      img.src = `/frames_hero/frame_${frameNumber}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };
      loadedImages[i] = img;
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderFrame = (index: number) => {
      const targetIndex = Math.max(0, Math.min(frameCount - 1, index));
      const img = images[targetIndex];
      if (!img || !img.complete) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Fit image nicely into canvas (aspect-contain or balanced cover)
      const imgAspect = img.naturalWidth / img.naturalHeight || 16 / 9;
      const canvasAspect = width / height;

      let drawW, drawH, drawX, drawY;

      if (canvasAspect > imgAspect) {
        drawH = height * 0.75;
        drawW = drawH * imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2 + 20;
      } else {
        drawW = width * 0.95;
        drawH = drawW / imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2 + 20;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    // Initial render
    renderFrame(currentFrameRef.current);

    let animationFrameId: number;
    let targetProgress = 0;
    let currentProgress = 0;
    const lerpFactor = 0.045; // Jelly smooth inertia coefficient

    const updateScrollTarget = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      // Target fraction of section scrolled (0 to 1)
      targetProgress = Math.max(0, Math.min(1, -rect.top / totalScrollable));

      // Liquid fill triggers when car turns towards front (scroll >= 65%)
      if (targetProgress >= 0.65) {
        setIsCarFacingFront(true);
      } else {
        setIsCarFacingFront(false);
      }
    };

    // Smooth Lerp Animation Loop synchronized with refresh rate (60fps/120fps)
    const animLoop = () => {
      // Lerp easing: current smoothly glides towards target like jelly
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.00001) {
        currentProgress += diff * lerpFactor;
        const frameIndex = Math.max(0, Math.min(frameCount - 1, Math.round(currentProgress * (frameCount - 1))));

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          renderFrame(frameIndex);
        }
      }

      animationFrameId = requestAnimationFrame(animLoop);
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget);

    updateScrollTarget();
    animationFrameId = requestAnimationFrame(animLoop);

    return () => {
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images]);

  return (
    <section ref={containerRef} className="relative h-[350vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-between overflow-hidden pt-28 pb-12 px-6">
        
        {/* Canvas Background / F1 Car Render */}
        <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center pointer-events-none">
          <canvas 
            ref={canvasRef}
            className="w-full h-full object-contain"
          />
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 bg-black/90 z-20 gap-3">
              <span className="animate-pulse tracking-widest text-xs uppercase font-mono">
                Loading F1 Car Frames ({loadProgress}%)
              </span>
              <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-600 transition-all duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Top Titles - Object Sans Black Slanted */}
        <div className="text-center z-10 flex flex-col items-center relative pt-4 pointer-events-none">
          <span className="font-racing text-zinc-400 text-sm md:text-base tracking-widest mb-1">
            Scuderia <span className="text-white">F1</span>
          </span>
          <h1 className="font-racing text-4xl md:text-6xl lg:text-7xl tracking-tight text-white drop-shadow-lg">
            Championship Racing Team
          </h1>
        </div>

        {/* CTA & Sub-caption */}
        <div className="text-center z-10 relative pb-4 flex flex-col items-center gap-3">
          <WaterFlowButton forceActive={isCarFacingFront}>
            Watch Replay
          </WaterFlowButton>
          <p className="text-zinc-500 text-xs tracking-wider uppercase font-medium">
            Lights out and away!
          </p>
        </div>

      </div>
    </section>
  );
}

