'use client';

import { useEffect, useRef, useState } from 'react';
import WaterFlowButton from '@/components/WaterFlowButton';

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
      const normalizedIndex = Math.max(0, Math.min(frameCount - 1, ((index % frameCount) + frameCount) % frameCount));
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

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    renderFrame(currentFrameRef.current);

    let animationFrameId: number;
    let forward = true;
    let floatFrame = currentFrameRef.current;
    const speed = 0.35; // Smooth sub-frame rotation speed per 60fps RAF tick

    const autoPlayLoop = () => {
      if (!isDragging) {
        floatFrame += forward ? speed : -speed;

        if (floatFrame >= frameCount - 1) {
          floatFrame = frameCount - 1;
          forward = false; // Reaches end frame -> start rotating backwards
        } else if (floatFrame <= 0) {
          floatFrame = 0;
          forward = true; // Reaches start frame -> start rotating forward
        }

        const roundedIndex = Math.round(floatFrame);
        if (roundedIndex !== currentFrameRef.current) {
          currentFrameRef.current = roundedIndex;
          setCurrentFrame(roundedIndex);
          renderFrame(roundedIndex);
        }
      } else {
        // Keep floatFrame in sync when dragging
        floatFrame = currentFrameRef.current;
      }
      animationFrameId = requestAnimationFrame(autoPlayLoop);
    };

    animationFrameId = requestAnimationFrame(autoPlayLoop);

    return () => {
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

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section ref={containerRef} className="py-24 bg-black text-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center overflow-hidden relative">
        
        {/* Clean Section Header - Object Sans Black Slanted */}
        <div className="relative z-10 mb-8">
          <h2 className="font-racing text-4xl md:text-6xl lg:text-7xl tracking-tight text-white">
            Prototype Limited Editions
          </h2>
        </div>

        {/* Large Borderless Pure Black Media Asset Container */}
        <div 
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative z-10 w-full h-[450px] md:h-[600px] lg:h-[680px] my-4 flex items-center justify-center bg-black overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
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
        </div>

        {/* Action Controls */}
        <div className="relative z-10 mt-6 flex flex-col md:flex-row items-center gap-6">
          <WaterFlowButton>
            Explore Specifications
          </WaterFlowButton>
          <a href="#telemetry" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors underline-offset-4 hover:underline font-mono">
            View Live Data
          </a>
        </div>

      </div>
    </section>
  );
}



