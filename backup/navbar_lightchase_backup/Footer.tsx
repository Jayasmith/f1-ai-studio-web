'use client';

import { useEffect, useRef, useState } from 'react';
import WaterFlowButton from '@/components/WaterFlowButton';

function MovingWheelsPlayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const frameCount = 240;

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(6, '0');
      img.src = `/frames_moving_wheels/frame_${frameNumber}.jpg`;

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

    let currentFrame = 0;
    let animationFrameId: number;
    let lastTime = performance.now();
    const frameInterval = 33; // ~30 FPS smooth video loop

    const renderFrame = (index: number) => {
      const img = images[index];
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

      const imgAspect = img.naturalWidth / img.naturalHeight || 21 / 9;
      const canvasAspect = width / height;

      let drawW, drawH, drawX, drawY;

      if (canvasAspect > imgAspect) {
        drawH = height;
        drawW = drawH * imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2;
      } else {
        drawW = width;
        drawH = drawW / imgAspect;
        drawX = (width - drawW) / 2;
        drawY = (height - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    const loop = (time: number) => {
      if (time - lastTime >= frameInterval) {
        lastTime = time;
        renderFrame(currentFrame);
        currentFrame = (currentFrame + 1) % frameCount;
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images]);

  return (
    <div className="relative w-full max-w-7xl mx-auto h-[400px] md:h-[550px] lg:h-[650px] my-12 flex items-center justify-center bg-black overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain relative z-10"
      />
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 bg-black/95 z-20 gap-3">
          <span className="animate-pulse tracking-widest text-xs uppercase font-mono">
            Loading Track Telemetry ({loadProgress}%)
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
  );
}

export default function Footer() {
  return (
    <footer className="pt-32 pb-12 px-6">
      {/* Mission Statement */}
      <div className="max-w-4xl mx-auto text-center mb-12 flex flex-col items-center">
        <h2 className="font-racing text-3xl md:text-5xl leading-[1.15] tracking-tight mb-8 text-white">
          We make products to celebrate and explore the history of video games with the respect it deserves.
        </h2>
        <WaterFlowButton>
          All Products
        </WaterFlowButton>
      </div>

      {/* Moving Wheels Video Loop Container */}
      <MovingWheelsPlayer />

      {/* Footer Links & Newsletter */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-xs md:text-sm text-zinc-400 mb-24">
        {/* Logo Col */}
        <div className="col-span-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white fill-current"
          >
            <path d="M12 2L2 22H22L12 2ZM12 8L17 18H7L12 8Z" />
          </svg>
        </div>

        {/* Links Col 1 */}
        <div className="col-span-1 flex flex-col gap-3">
          <a href="#" className="hover:text-white transition-colors">Store</a>
          <a href="#" className="hover:text-white transition-colors">Pocket</a>
          <a href="#" className="hover:text-white transition-colors">Products</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
          <a href="#" className="hover:text-white transition-colors">Developer</a>
        </div>

        {/* Links Col 2 */}
        <div className="col-span-1 flex flex-col gap-3">
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Press</a>
          <a href="#" className="hover:text-white transition-colors">RSS</a>
        </div>

        {/* Newsletter Col */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <p className="leading-relaxed">Subscribe to our newsletter for the latest updates and news</p>
          <form className="flex border-b border-zinc-700 pb-2 relative">
            <input 
              type="email" 
              placeholder="E-Mail" 
              className="bg-transparent outline-none w-full text-white placeholder:text-zinc-600"
            />
            <button type="submit" className="text-white hover:text-brand-neon transition-colors font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
        <div className="flex gap-12">
          <span>Analogue</span>
          <span>All rights reserved.</span>
        </div>
        <div>
          <span>©2026</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}

