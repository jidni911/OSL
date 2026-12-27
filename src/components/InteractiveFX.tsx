import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { ensureGsap } from '../utils/gsapSetup';

/* 1. GSAP quickTo MAGNETIC ELASTIC BUTTON (GPU-only, elastic snap-back) */
interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: ReactNode;
}

export function MagneticButton({
  strength = 0.28,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  style,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const settersRef = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    scale: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { gsap } = ensureGsap();
    settersRef.current = {
      x: gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' }),
      scale: gsap.quickTo(el, 'scale', { duration: 0.35, ease: 'power3.out' }),
    };
    return () => {
      gsap.killTweensOf(el);
      settersRef.current = null;
    };
  }, []);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    const s = settersRef.current;
    if (el && s) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      s.x((e.clientX - cx) * strength);
      s.y((e.clientY - cy) * strength);
      s.scale(1.035);
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { gsap } = ensureGsap();
      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.72,
        ease: 'elastic.out(1, 0.42)',
        overwrite: 'auto',
      });
    }
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ ...style, willChange: 'transform' }}
      {...rest}
    >
      {children}
    </button>
  );
}

/* 2. GSAP quickTo 3D PERSPECTIVE TILT GLASS CARD (Dual-Theme Specular Flare) */
interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltGlassCard({
  children,
  className = '',
  maxTilt = 5.5,
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const settersRef = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    o: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const flare = flareRef.current;
    if (!card || !flare || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { gsap } = ensureGsap();
    gsap.set(card, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
    settersRef.current = {
      rx: gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' }),
      ry: gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' }),
      y: gsap.quickTo(card, 'y', { duration: 0.5, ease: 'power3.out' }),
      o: gsap.quickTo(flare, 'opacity', { duration: 0.35, ease: 'power2.out' }),
    };
    return () => {
      gsap.killTweensOf(card);
      gsap.killTweensOf(flare);
      settersRef.current = null;
    };
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const flare = flareRef.current;
    const s = settersRef.current;
    if (!card || !flare || !s) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    s.rx((0.5 - py) * maxTilt * 2);
    s.ry((px - 0.5) * maxTilt * 2);
    s.y(-4);
    s.o(1);
    flare.style.background = `radial-gradient(340px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, var(--tilt-flare), var(--tilt-flare-mid) 36%, transparent 72%)`;
  };

  const handleLeave = () => {
    const s = settersRef.current;
    if (!s) return;
    s.rx(0);
    s.ry(0);
    s.y(0);
    s.o(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative glass-card overflow-hidden ${className}`}
      style={{ willChange: 'transform' }}
    >
      <div
        ref={flareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* 3. GSAP MORPHING SLIDING-PILL TAB BAR (Dual Theme, Flip-smooth) */
interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface MorphingTabsProps<T extends string> {
  tabs: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  compact?: boolean;
}

export function MorphingTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  compact = false,
}: MorphingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    const { gsap } = ensureGsap();
    const update = (instant = false) => {
      const btn = btnRefs.current[activeId];
      const pill = pillRef.current;
      if (!btn || !pill) return;
      if (instant) {
        gsap.set(pill, { x: btn.offsetLeft, width: btn.offsetWidth, opacity: 1 });
        setMounted(true);
      } else {
        gsap.to(pill, {
          x: btn.offsetLeft,
          width: btn.offsetWidth,
          opacity: 1,
          duration: 0.48,
          ease: 'power4.out',
          overwrite: 'auto',
        });
      }
    };
    update(!mounted);
    const onResize = () => update(true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeId, tabs.length, mounted]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center p-1 rounded-xl bg-soft border border-line backdrop-blur-xl overflow-x-auto max-w-full ${
        compact ? 'gap-0.5' : 'gap-1'
      }`}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-0 rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 shadow-[0_6px_20px_-6px_rgba(249,115,22,0.75),inset_0_1px_0_rgba(255,255,255,0.32)] pointer-events-none opacity-0"
        style={{ willChange: 'transform, width' }}
      />

      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[tab.id] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`relative z-10 whitespace-nowrap shrink-0 rounded-lg font-medium transition-colors duration-200 cursor-pointer ${
              compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm'
            } ${active ? 'text-white' : 'text-ink-muted hover:text-ink'}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* 4. GSAP quickTo CURSOR AMBIENT AURA (Desktop only, zero manual rAF loop) */
export function CursorAura() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orbRef.current;
    if (
      !el ||
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const { gsap } = ensureGsap();
    gsap.set(el, { x: window.innerWidth * 0.5 - 240, y: window.innerHeight * 0.3 - 240 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.85, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.85, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX - 240);
      yTo(e.clientY - 240);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[480px] h-[480px] rounded-full z-[1] hidden md:block"
      style={{
        opacity: 'var(--cursor-aura-opacity)',
        background:
          'radial-gradient(circle, rgba(249, 115, 22, 0.24) 0%, rgba(249, 115, 22, 0.08) 38%, transparent 68%)',
        willChange: 'transform',
        transition: 'opacity 360ms ease',
      }}
    />
  );
}
