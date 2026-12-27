import { useEffect, useState } from 'react';
import { ArrowUp, Search } from 'lucide-react';
import { MagneticButton } from './InteractiveFX';

interface QuickDockProps {
  onOpenPalette: () => void;
}

export function QuickDock({ onOpenPalette }: QuickDockProps) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
      setShowTop(y > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
      {/* Quick Search / Command Palette Trigger */}
      <MagneticButton
        type="button"
        strength={0.25}
        onClick={onOpenPalette}
        aria-label="Open quick navigation palette"
        className="h-11 px-3.5 rounded-full glass-panel border-white/20 text-zinc-100 hover:border-orange-500/55 inline-flex items-center gap-2 text-xs font-medium shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] cursor-pointer transition-colors"
      >
        <Search className="w-3.5 h-3.5 text-orange-400" />
        <span className="hidden sm:inline">Quick Jump</span>
        <kbd className="hidden sm:inline font-mono text-[10px] text-zinc-400 bg-white/[0.07] px-1.5 py-0.5 rounded">
          ⌘K
        </kbd>
      </MagneticButton>

      {/* Scroll-Progress Radial Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className={`relative w-11 h-11 rounded-full glass-panel border-white/20 flex items-center justify-center text-white shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] cursor-pointer transition-all duration-300 hover:border-orange-500/60 hover:scale-105 ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <svg
          className="absolute inset-0 w-11 h-11 -rotate-90 pointer-events-none"
          viewBox="0 0 44 44"
        >
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
          />
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="#F97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 80ms linear' }}
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10 text-orange-300" />
      </button>
    </div>
  );
}
