import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ensureGsap } from '../utils/gsapSetup';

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
  distance = 24,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: distance, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          delay: delay / 1000,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(el, { autoAlpha: 1, y: 0, scale: 1 });
    });

    return () => mm.revert();
  }, [delay, distance]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = ensureGsap();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const counter = { val: 0 };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          val: target,
          duration: durationMs / 1000,
          ease: 'expo.out',
          onUpdate: () => setValue(Math.round(counter.val)),
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(counter);
    };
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
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const bar = barRef.current;
    if (!wrap || !bar) return;

    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          delay: delay / 1000,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(bar, { scaleX: 1 });
    });

    return () => mm.revert();
  }, [delay]);

  return (
    <div ref={wrapRef} className={`h-1.5 w-full rounded-full bg-line overflow-hidden ${className}`}>
      <div
        ref={barRef}
        className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400 origin-left"
        style={{ width: `${percent}%`, transform: 'scaleX(0)', willChange: 'transform' }}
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
