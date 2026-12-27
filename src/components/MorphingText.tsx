import { useEffect, useState } from 'react';

interface MorphingTextProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export function MorphingText({
  words,
  intervalMs = 3200,
  className = '',
}: MorphingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span className={`inline-grid align-bottom ${className}`}>
      <span className="invisible col-start-1 row-start-1 pointer-events-none select-none">
        {words.reduce((a, b) => (a.length >= b.length ? a : b), '')}
      </span>
      <span
        key={words[index]}
        className="col-start-1 row-start-1 animate-morph-word bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent"
      >
        {words[index]}
      </span>
    </span>
  );
}

interface KineticTickerProps {
  items: string[];
  reverse?: boolean;
}

export function KineticTicker({ items, reverse = false }: KineticTickerProps) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="kinetic-ribbon relative overflow-hidden py-5 backdrop-blur-sm select-none"
    >
      <div
        className={`flex w-max items-center gap-10 ${
          reverse ? 'marquee-track-right' : 'marquee-track-left'
        }`}
        style={{ animationDuration: reverse ? '50s' : '44s' }}
      >
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span
              className={`font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight whitespace-nowrap ${
                idx % 2 === 0 ? 'kinetic-filled' : 'text-transparent kinetic-outline'
              }`}
            >
              {text}
            </span>
            <span className="w-2 h-2 rounded-full bg-orange-500/65 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
