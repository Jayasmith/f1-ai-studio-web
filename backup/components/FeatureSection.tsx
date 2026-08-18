'use client';

import { useEffect, useRef, useState } from 'react';

export default function FeatureSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  
  const frameCount = 144; // 000000 to 000143
  const dragStartXRef = useRef(0);
  const dragStartFrameRef = useRef(0);
  const currentFrameRef = useRef(0);

  useEffect(() => {
    // Preload 144 360 rotation frames
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(6, '0');
      img.src = `/frames_F1_car_360_rotate/frame_${frameNumber}.jpg`;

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
      const normalizedIndex = ((index % frameCount) + frameCount) % frameCount;
      const img = images[normalizedIndex];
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

      const imgAspect = img.naturalWidth / img.naturalHeight || 16 / 9;
      const canvasAspect = width / height;

      let drawW, drawH, drawX, drawY;

      if (canvasAspect > imgAspect) {
        drawH = height * 0.85;
        drawW = drawH * imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2;
      } else {
        drawW = width * 0.95;
        drawH = drawW / imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    renderFrame(currentFrameRef.current);

    let animationFrameId: number;

    const handleScroll = () => {
      if (isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      
      if (rect.top <= windowH && rect.bottom >= 0) {
        const totalDistance = rect.height + windowH;
        const progress = Math.max(0, Math.min(1, (windowH - rect.top) / totalDistance));
        const frameIndex = Math.floor(progress * (frameCount * 2)) % frameCount;
        
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          setCurrentFrame(frameIndex);
          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(() => renderFrame(frameIndex));
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images, isDragging]);

  // Handle Drag to Rotate
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartFrameRef.current = currentFrameRef.current;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const sensitivity = 0.5; // pixels per frame shift
    const frameShift = Math.floor(deltaX * sensitivity);
    const newFrame = ((dragStartFrameRef.current + frameShift) % frameCount + frameCount) % frameCount;
    
    currentFrameRef.current = newFrame;
    setCurrentFrame(newFrame);
    
    if (canvasRef.current && images[newFrame]) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const img = images[newFrame];
        
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);
        
        const imgAspect = img.naturalWidth / img.naturalHeight || 16 / 9;
        const canvasAspect = width / height;
        let drawW, drawH, drawX, drawY;

        if (canvasAspect > imgAspect) {
          drawH = height * 0.85;
          drawW = drawH * imgAspect;
          drawX = (width - drawW) / 2;
          drawY = (height - drawH) / 2;
        } else {
          drawW = width * 0.95;
          drawH = drawW / imgAspect;
          drawX = (width - drawW) / 2;
          drawY = (height - drawH) / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section ref={containerRef} className="px-4 md:px-8 lg:px-12 py-16 bg-black">
      <div className="bg-zinc-950 border border-white/10 text-white rounded-[2.5rem] p-6 md:p-12 lg:p-16 flex flex-col items-center text-center overflow-hidden relative shadow-2xl">
        
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-red-600/10 blur-[150px] pointer-events-none rounded-full" />

        {/* Section Header */}
        <div className="relative z-10 mb-8">
          <span className="text-xs md:text-sm font-mono uppercase tracking-widest text-red-500 font-semibold mb-2 block">
            360° Interactive Telemetry
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Prototype Limited Editions
          </h2>
        </div>

        {/* Large Borderless Media Asset Container */}
        <div 
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative z-10 w-full h-[450px] md:h-[600px] lg:h-[680px] my-4 flex items-center justify-center bg-black/80 rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none group"
        >
          {/* Subtle Grid Overlay */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
              backgroundSize: '28px 28px'
            }}
          />

          {/* 360 Canvas */}
          <canvas 
            ref={canvasRef}
            className="w-full h-full object-contain relative z-10"
          />

          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 bg-black/95 z-20 gap-3">
              <span className="animate-pulse tracking-widest text-xs uppercase font-mono">
                Loading 360° Render ({loadProgress}%)
              </span>
              <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-600 transition-all duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Interactive HUD Overlay */}
          <div className="absolute top-6 left-6 z-20 flex items-center gap-3 pointer-events-none">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
              360° Interactive Viewport
            </span>
          </div>

          <div className="absolute bottom-6 right-6 z-20 pointer-events-none font-mono text-[10px] uppercase text-zinc-500 tracking-widest bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            Angle: {Math.floor((currentFrame / frameCount) * 360)}°
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              Drag to Rotate 360°
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="relative z-10 mt-6 flex flex-col md:flex-row items-center gap-6">
          <button className="bg-white text-black px-10 py-3.5 rounded-full font-semibold text-sm hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            Explore Specifications
          </button>
          <a href="#telemetry" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors underline-offset-4 hover:underline font-mono">
            View Live Data
          </a>
        </div>

      </div>
    </section>
  );
}


