import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

/* 1. MAGNETIC SPRING BUTTON */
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
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setOffset({
        x: (e.clientX - cx) * strength,
        y: (e.clientY - cy) * strength,
      });
      setActive(true);
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    setActive(false);
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{
        ...style,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${active ? 1.03 : 1})`,
        transition: active
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

/* 2. 3D PERSPECTIVE TILT GLASS CARD WITH SPECULAR GLOW */
interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltGlassCard({
  children,
  className = '',
  maxTilt = 7,
}: TiltGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState((s) => ({ ...s, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative glass-card overflow-hidden ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translate3d(0, ${
          state.active ? -4 : 0
        }px, 0)`,
        transition: state.active
          ? 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, box-shadow 220ms ease'
          : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 260ms ease',
        willChange: 'transform',
      }}
    >
      {/* Dynamic cursor-tracked specular glass flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${state.gx}% ${state.gy}%, rgba(249, 115, 22, 0.22), rgba(255, 255, 255, 0.05) 35%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* 3. MORPHING SLIDING-PILL TAB BAR */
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
      className={`relative inline-flex items-center p-1 rounded-xl bg-white/[0.05] border border-white/[0.11] backdrop-blur-xl overflow-x-auto max-w-full ${
        compact ? 'gap-0.5' : 'gap-1'
      }`}
    >
      {/* Morphing sliding orange glass pill */}
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 shadow-[0_6px_20px_-6px_rgba(249,115,22,0.85),inset_0_1px_0_rgba(255,255,255,0.3)] pointer-events-none"
        style={{
          left: `${indicator.left}px`,
          width: `${indicator.width}px`,
          opacity: indicator.ready ? 1 : 0,
          transition:
            'left 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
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
            } ${active ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* 4. ULTRA-SMOOTH CURSOR AMBIENT AURA (Desktop only) */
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

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[480px] h-[480px] rounded-full z-[1] hidden md:block opacity-45"
      style={{
        background:
          'radial-gradient(circle, rgba(249, 115, 22, 0.22) 0%, rgba(234, 88, 12, 0.08) 40%, transparent 70%)',
        filter: 'blur(36px)',
        willChange: 'transform',
      }}
    />
  );
}
