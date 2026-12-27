import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

/* 1. SILKY DAMPED MAGNETIC SPRING BUTTON (Zero React re-renders per frame) */
interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: ReactNode;
}

export function MagneticButton({
  strength = 0.24,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  style,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const physics = useRef({ tx: 0, ty: 0, ts: 1, x: 0, y: 0, s: 1, raf: 0, running: false });

  const startLoop = () => {
    const p = physics.current;
    if (p.running) return;
    p.running = true;

    const tick = () => {
      const el = ref.current;
      const ease = 0.14;
      p.x += (p.tx - p.x) * ease;
      p.y += (p.ty - p.y) * ease;
      p.s += (p.ts - p.s) * ease;

      if (el) {
        el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${p.s.toFixed(4)})`;
      }

      const settled =
        Math.abs(p.tx - p.x) < 0.05 &&
        Math.abs(p.ty - p.y) < 0.05 &&
        Math.abs(p.ts - p.s) < 0.0008;

      if (settled) {
        p.x = p.tx;
        p.y = p.ty;
        p.s = p.ts;
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${p.s})`;
        }
        p.running = false;
      } else {
        p.raf = requestAnimationFrame(tick);
      }
    };

    p.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const p = physics.current;
    return () => cancelAnimationFrame(p.raf);
  }, []);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      physics.current.tx = (e.clientX - cx) * strength;
      physics.current.ty = (e.clientY - cy) * strength;
      physics.current.ts = 1.03;
      startLoop();
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    physics.current.tx = 0;
    physics.current.ty = 0;
    physics.current.ts = 1;
    startLoop();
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

/* 2. SILKY 3D PERSPECTIVE TILT GLASS CARD (rAF Lerp + Dual-Theme Specular Flare) */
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
  const p = useRef({
    trx: 0,
    try: 0,
    tty: 0,
    to: 0,
    rx: 0,
    ry: 0,
    ty: 0,
    o: 0,
    gx: 50,
    gy: 50,
    raf: 0,
    running: false,
  });

  const startLoop = () => {
    const s = p.current;
    if (s.running) return;
    s.running = true;

    const tick = () => {
      const card = cardRef.current;
      const flare = flareRef.current;
      const ease = 0.11;

      s.rx += (s.trx - s.rx) * ease;
      s.ry += (s.try - s.ry) * ease;
      s.ty += (s.tty - s.ty) * ease;
      s.o += (s.to - s.o) * ease;

      if (card) {
        card.style.transform = `perspective(1000px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) translate3d(0, ${s.ty.toFixed(2)}px, 0)`;
      }
      if (flare) {
        flare.style.opacity = s.o.toFixed(3);
        flare.style.background = `radial-gradient(340px circle at ${s.gx.toFixed(1)}% ${s.gy.toFixed(1)}%, var(--tilt-flare), var(--tilt-flare-mid) 36%, transparent 72%)`;
      }

      const settled =
        Math.abs(s.trx - s.rx) < 0.02 &&
        Math.abs(s.try - s.ry) < 0.02 &&
        Math.abs(s.tty - s.ty) < 0.04 &&
        Math.abs(s.to - s.o) < 0.01;

      if (settled) {
        s.rx = s.trx;
        s.ry = s.try;
        s.ty = s.tty;
        s.o = s.to;
        if (card) {
          card.style.transform = `perspective(1000px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) translate3d(0, ${s.ty}px, 0)`;
        }
        if (flare) flare.style.opacity = String(s.o);
        s.running = false;
      } else {
        s.raf = requestAnimationFrame(tick);
      }
    };

    s.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const s = p.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const s = p.current;
    s.trx = (0.5 - py) * maxTilt * 2;
    s.try = (px - 0.5) * maxTilt * 2;
    s.tty = -4;
    s.to = 1;
    s.gx = px * 100;
    s.gy = py * 100;
    startLoop();
  };

  const handleLeave = () => {
    const s = p.current;
    s.trx = 0;
    s.try = 0;
    s.tty = 0;
    s.to = 0;
    startLoop();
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

/* 3. MORPHING SLIDING-PILL TAB BAR (Dual Theme) */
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
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const update = () => {
      const btn = btnRefs.current[activeId];
      const wrap = containerRef.current;
      if (btn && wrap) {
        setIndicator({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
          ready: true,
        });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeId, tabs.length]);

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
        aria-hidden="true"
        className="absolute top-1 bottom-1 rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 shadow-[0_6px_20px_-6px_rgba(249,115,22,0.75),inset_0_1px_0_rgba(255,255,255,0.32)] pointer-events-none"
        style={{
          left: `${indicator.left}px`,
          width: `${indicator.width}px`,
          opacity: indicator.ready ? 1 : 0,
          transition:
            'left 420ms cubic-bezier(0.16, 1, 0.3, 1), width 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease',
        }}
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

/* 4. SILKY CURSOR AMBIENT AURA (Desktop only, dual-theme opacity) */
export function CursorAura() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${(currentX - 240).toFixed(1)}px, ${(currentY - 240).toFixed(1)}px, 0)`;
      }
      if (Math.abs(targetX - currentX) < 0.3 && Math.abs(targetY - currentY) < 0.3) {
        running = false;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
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
