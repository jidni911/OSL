import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../data/siteData';

interface HorizontalJourneyProps {
  products: ProductItem[];
  onInspect: (product: ProductItem) => void;
}

export function HorizontalJourney({ products, onInspect }: HorizontalJourneyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      if (prefersReduced) {
        currentP = targetP;
      } else {
        currentP += (targetP - currentP) * 0.12;
        if (Math.abs(targetP - currentP) < 0.0004) currentP = targetP;
      }

      const track = trackRef.current;
      if (track) {
        const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 80);
        track.style.transform = `translate3d(${(-currentP * maxShift).toFixed(2)}px, 0, 0)`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${currentP.toFixed(4)})`;
      }

      const nextIdx = Math.min(
        products.length - 1,
        Math.round(currentP * (products.length - 1))
      );
      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIdx(nextIdx);
      }

      if (currentP === targetP) {
        running = false;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const readTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      targetP = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    readTarget();
    window.addEventListener('scroll', readTarget, { passive: true });
    window.addEventListener('resize', readTarget);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readTarget);
      window.removeEventListener('resize', readTarget);
    };
  }, [products.length]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative hidden md:block"
      style={{ height: `${Math.max(260, products.length * 40)}vh` }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Top editorial rail */}
        <div className="max-w-7xl w-full mx-auto px-8 mb-10 flex items-end justify-between gap-8">
          <div>
            <p className="text-xs font-semibold text-accent tracking-wide mb-2">
              Scroll to Glide · Interactive Suite Journey
            </p>
            <h2
              id="journey-heading"
              className="text-3xl lg:text-5xl font-display font-bold tracking-tight text-ink leading-[1.08]"
            >
              Thirteen platforms. One fluid motion.
            </h2>
          </div>

          <div className="text-right shrink-0 space-y-2">
            <p className="font-mono text-2xl font-bold text-ink tabular-nums">
              <span className="text-accent">{String(activeIdx + 1).padStart(2, '0')}</span>
              <span className="text-ink-subtle"> / {String(products.length).padStart(2, '0')}</span>
            </p>
            <div className="w-44 h-1 rounded-full bg-line overflow-hidden">
              <div
                ref={barRef}
                className="h-full bg-gradient-to-r from-orange-600 to-amber-400 origin-left"
                style={{ transform: 'scaleX(0)', willChange: 'transform' }}
              />
            </div>
          </div>
        </div>

        {/* Inertial Horizontal Moving Glass Track */}
        <div className="w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 pl-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-16"
            style={{ willChange: 'transform' }}
          >
            {products.map((product, idx) => {
              const isFocus = idx === activeIdx;
              return (
                <article
                  key={product.id}
                  onClick={() => onInspect(product)}
                  className={`shrink-0 w-[340px] lg:w-[390px] rounded-2xl p-7 flex flex-col justify-between cursor-pointer select-none ${
                    isFocus
                      ? 'glass-panel border-orange-500/50 shadow-[0_26px_70px_-22px_rgba(249,115,22,0.28)]'
                      : 'glass-card opacity-75 hover:opacity-100'
                  }`}
                  style={{
                    transform: isFocus ? 'scale(1.03) translate3d(0, -6px, 0)' : 'scale(0.96)',
                    transition:
                      'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease, border-color 320ms ease, box-shadow 420ms ease',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-5">
                      <span className="font-mono text-accent tabular-nums font-semibold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-ink-muted">
                        {product.compliance || product.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-display font-bold text-ink tracking-tight">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-accent leading-snug">
                      {product.tagline}
                    </p>
                    <p className="mt-4 text-sm text-ink-muted leading-relaxed line-clamp-3">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-line flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {product.modules.length} modules
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
