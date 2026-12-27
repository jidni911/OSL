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
  const [progress, setProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = -rect.top / scrollable;
      const p = Math.min(Math.max(raw, 0), 1);
      setProgress(p);

      const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 80);
      setTranslateX(p * maxShift);
      setActiveIdx(Math.min(products.length - 1, Math.round(p * (products.length - 1))));
    };

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [products.length]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative hidden md:block"
      style={{ height: `${Math.max(260, products.length * 42)}vh` }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Top editorial rail */}
        <div className="max-w-7xl w-full mx-auto px-8 mb-10 flex items-end justify-between gap-8">
          <div>
            <p className="text-xs font-semibold text-orange-400 tracking-wide mb-2">
              Scroll to Glide · Interactive Suite Journey
            </p>
            <h2
              id="journey-heading"
              className="text-3xl lg:text-5xl font-display font-bold tracking-tight text-white leading-[1.08]"
            >
              Thirteen platforms. One fluid motion.
            </h2>
          </div>

          <div className="text-right shrink-0 space-y-2">
            <p className="font-mono text-2xl font-bold text-white tabular-nums">
              <span className="text-orange-400">{String(activeIdx + 1).padStart(2, '0')}</span>
              <span className="text-zinc-600"> / {String(products.length).padStart(2, '0')}</span>
            </p>
            <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-600 to-amber-400 origin-left"
                style={{
                  transform: `scaleX(${progress})`,
                  transition: 'transform 80ms linear',
                }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Moving Glass Track */}
        <div className="w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 pl-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-16 will-change-transform"
            style={{
              transform: `translate3d(-${translateX}px, 0, 0)`,
              transition: 'transform 90ms linear',
            }}
          >
            {products.map((product, idx) => {
              const dist = Math.abs(idx - activeIdx);
              const isFocus = dist === 0;
              return (
                <article
                  key={product.id}
                  onClick={() => onInspect(product)}
                  className={`shrink-0 w-[340px] lg:w-[390px] rounded-2xl p-7 flex flex-col justify-between cursor-pointer select-none transition-all duration-300 ${
                    isFocus
                      ? 'glass-panel border-orange-500/50 shadow-[0_24px_70px_-20px_rgba(249,115,22,0.28)]'
                      : 'glass-card opacity-70 hover:opacity-100'
                  }`}
                  style={{
                    transform: isFocus ? 'scale(1.03) translateY(-6px)' : 'scale(0.96)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-5">
                      <span className="font-mono text-orange-400 tabular-nums font-semibold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-zinc-400">
                        {product.compliance || product.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-display font-bold text-white tracking-tight">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-orange-300 leading-snug">
                      {product.tagline}
                    </p>
                    <p className="mt-4 text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {product.modules.length} modules
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400">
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
