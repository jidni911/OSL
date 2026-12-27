import { useEffect, useState } from 'react';
import { ArrowUp, Moon, Search, Sun } from 'lucide-react';
import { MagneticButton } from './InteractiveFX';

interface QuickDockProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function QuickDock({ theme, onToggleTheme, onOpenPalette }: QuickDockProps) {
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
      {/* Light / Dark Glass Theme Toggle */}
      <MagneticButton
        type="button"
        strength={0.22}
        onClick={onToggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        title={theme === 'light' ? 'Switch to Dark Glass' : 'Switch to Light Glass'}
        className="w-11 h-11 rounded-full glass-panel text-ink hover:border-orange-500/55 inline-flex items-center justify-center cursor-pointer transition-colors"
      >
        <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          {theme === 'light' ? (
            <Moon className="w-4 h-4 text-orange-600" />
          ) : (
            <Sun className="w-4 h-4 text-amber-400" />
          )}
        </span>
      </MagneticButton>

      {/* Quick Search / Command Palette Trigger */}
      <MagneticButton
        type="button"
        strength={0.22}
        onClick={onOpenPalette}
        aria-label="Open quick navigation palette"
        className="h-11 px-3.5 rounded-full glass-panel text-ink hover:border-orange-500/55 inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-colors"
      >
        <Search className="w-3.5 h-3.5 text-accent" />
        <span className="hidden sm:inline">Quick Jump</span>
        <kbd className="hidden sm:inline font-mono text-[10px] text-ink-muted bg-soft px-1.5 py-0.5 rounded border border-line">
          ⌘K
        </kbd>
      </MagneticButton>

      {/* Scroll-Progress Radial Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className={`relative w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ink cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-orange-500/60 hover:scale-105 ${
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
            stroke="var(--line)"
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
            style={{ transition: 'stroke-dashoffset 120ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10 text-accent" />
      </button>
    </div>
  );
}
