import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  distance = 20,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : `translate3d(0, ${distance}px, 0) scale(0.988)`,
        transition: `opacity 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 1100,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
      {suffix ? <span className="text-accent">{suffix}</span> : null}
    </span>
  );
}

interface AnimatedBarProps {
  percent: number;
  className?: string;
  delay?: number;
}

export function AnimatedBar({ percent, className = '', delay = 0 }: AnimatedBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`h-1.5 w-full rounded-full bg-line overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400 origin-left"
        style={{
          width: `${percent}%`,
          transform: visible ? 'scaleX(1)' : 'scaleX(0)',
          transition: `transform 880ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        }}
      />
    </div>
  );
}

interface ClientMarqueeProps {
  logos: string[];
}

export function ClientMarquee({ logos }: ClientMarqueeProps) {
  const midpoint = Math.ceil(logos.length / 2);
  const rowOne = logos.slice(0, midpoint);
  const rowTwo = logos.slice(midpoint);

  const renderTile = (src: string, idx: number, prefix: string) => (
    <div
      key={`${prefix}-${idx}`}
      className="shrink-0 w-48 sm:w-60 h-28 sm:h-32 bg-white/95 border border-line rounded-2xl px-5 py-3.5 flex items-center justify-center shadow-[0_10px_28px_-14px_rgba(20,20,19,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.03] hover:border-orange-400 hover:shadow-[0_16px_36px_-14px_rgba(249,115,22,0.36)] group"
    >
      <img
        src={src}
        alt={`Orange Solutions client organization logo ${idx + 1}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="max-h-20 sm:max-h-24 max-w-full object-contain opacity-95 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );

  return (
    <div className="space-y-5 overflow-hidden marquee-mask">
      {/* Row 1 */}
      <div className="marquee-row overflow-hidden py-1.5">
        <div className="flex w-max gap-5 marquee-track-left">
          {rowOne.map((src, i) => renderTile(src, i, 'r1a'))}
          {rowOne.map((src, i) => renderTile(src, i, 'r1b'))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="marquee-row overflow-hidden py-1.5">
        <div className="flex w-max gap-5 marquee-track-right">
          {rowTwo.map((src, i) => renderTile(src, i + midpoint, 'r2a'))}
          {rowTwo.map((src, i) => renderTile(src, i + midpoint, 'r2b'))}
        </div>
      </div>
    </div>
  );
}
