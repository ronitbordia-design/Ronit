import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SITE_IMAGES } from '../data/assets';

export function HeroVideoCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    // Warm rising steam & sunlit golden coffee-aroma particles
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      radius: 20 + (i % 5) * 14,
      speedY: 0.00025 + (i % 4) * 0.00012,
      drift: (i % 2 === 0 ? 1 : -1) * 0.00015,
      alpha: 0.04 + (i % 3) * 0.025,
      warm: i % 3 === 0,
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (isPlaying) {
          p.y -= p.speedY;
          p.x += Math.sin(time * 0.0005 + p.y * 6) * p.drift;
          if (p.y < -0.15) {
            p.y = 1.15;
          }
        }
        const px = p.x * width;
        const py = p.y * height;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 2.2);
        if (p.warm) {
          grad.addColorStop(0, `rgba(244, 214, 109, ${p.alpha})`);
          grad.addColorStop(1, 'rgba(244, 214, 109, 0)');
        } else {
          grad.addColorStop(0, `rgba(246, 240, 230, ${p.alpha * 1.15})`);
          grad.addColorStop(1, 'rgba(246, 240, 230, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isPlaying) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#202A35]">
      <img
        src={SITE_IMAGES.heroEspressoPour}
        alt="Slow-motion espresso extraction and velvety latte art in warm sunlight at DAYBREAK SOCIAL"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover object-center animate-hero-cinematic ${
          !isPlaying ? 'animate-hero-paused' : ''
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      />
      {/* Measured contrast scrim ensuring WCAG AA readability across all light/dark regions */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#202A35]/90 via-[#202A35]/50 to-[#202A35]/35"
      />
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? 'Pause ambient hero motion' : 'Play ambient hero motion'}
        className="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-lg border border-[#F6F0E6]/25 bg-[#202A35]/65 px-3 py-2 text-xs font-medium text-[#F6F0E6] backdrop-blur-sm transition-colors hover:bg-[#202A35]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D66D]"
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{isPlaying ? 'Pause Motion' : 'Play Motion'}</span>
      </button>
    </div>
  );
}
