import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { MagneticButton } from './InteractiveFX';
import { ensureGsap } from '../utils/gsapSetup';

interface StageScene {
  id: string;
  productId: string;
  eyebrow: string;
  title: string;
  summary: string;
  statLabel: string;
  statValue: string;
  image: string;
}

const SCENES: StageScene[] = [
  {
    id: 'scene-mfg',
    productId: 'zab-erp',
    eyebrow: '01 · Manufacturing & Textiles',
    title: 'Precision from raw yarn to finished shipment.',
    summary:
      'Synchronize BOM, batch costing, warehouse transfers, and NBR Mushak 4.3 automatically on every production floor.',
    statLabel: 'Process Consistency Gain',
    statValue: '40–80%',
    image: MEDIA_ASSETS.manufacturing,
  },
  {
    id: 'scene-retail',
    productId: 'zab-retail',
    eyebrow: '02 · Retail Chains & Dining',
    title: 'Offline-first checkout synced to every kitchen.',
    summary:
      'Run QR ordering, multi-outlet promotions, barcode stock reconciliation, and instant Mushak 6.3 invoices from one console.',
    statLabel: 'Inventory Optimization',
    statValue: '20–50%',
    image: MEDIA_ASSETS.retailPos,
  },
  {
    id: 'scene-health',
    productId: 'zab-medisuit',
    eyebrow: '03 · Pharma & Healthcare',
    title: 'Clinical rigor paired with real-time lab control.',
    summary:
      'Connect OPD/IPD billing, diagnostic analyzers, QA/QC batch release, and pharmacy stock with ISO 27001 security.',
    statLabel: 'Data Accuracy Increase',
    statValue: '30–60%',
    image: MEDIA_ASSETS.healthcareLab,
  },
];

interface MorphingStageProps {
  onInspectProductId: (productId: string) => void;
}

export function MorphingStage({ onInspectProductId }: MorphingStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      // Initial aperture state (GSAP clip-path wipe + scale)
      gsap.set(frame, {
        scale: 0.88,
        clipPath: 'inset(6% 5% 6% 5% round 36px)',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(SCENES.length - 1, Math.floor(p * SCENES.length));
            if (nextIdx !== activeIdxRef.current) {
              activeIdxRef.current = nextIdx;
              setActiveIdx(nextIdx);
            }
            // Scrub progress rails cleanly
            SCENES.forEach((_, idx) => {
              const segStart = idx / SCENES.length;
              const segWidth = 1 / SCENES.length;
              const fill = Math.min(Math.max((p - segStart) / segWidth, 0), 1);
              const bar = barRefs.current[idx];
              if (bar) {
                gsap.set(bar, { scaleX: fill });
              }
            });
          },
        },
      });

      // Aperture opens smoothly as section settles in
      tl.to(
        frame,
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 22px)',
          ease: 'power2.out',
          duration: 0.28,
        },
        0
      );

      // Gentle scrubbed cinematic zoom across the photography layer
      imgRefs.current.forEach((imgWrap) => {
        if (imgWrap) {
          tl.fromTo(
            imgWrap,
            { scale: 1.02, yPercent: -2 },
            { scale: 1.12, yPercent: 2, ease: 'none', duration: 1 },
            0
          );
        }
      });
    });

    mm.add('(min-width: 768px) and (prefers-reduced-motion: reduce)', () => {
      gsap.set(frame, { scale: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)' });
    });

    return () => mm.revert();
  }, []);

  // Crisp GSAP narrative entrance on scene switch
  useEffect(() => {
    const el = narrativeRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { gsap } = ensureGsap();
    gsap.fromTo(
      el.children,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
  }, [activeIdx]);

  const activeScene = SCENES[activeIdx];

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive industry transformation stage"
      className="relative hidden md:block h-[240vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 lg:px-10">
        <div
          ref={frameRef}
          className="relative max-w-7xl w-full h-[76vh] max-h-[680px] mx-auto overflow-hidden border border-line shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] rounded-[22px]"
          style={{ willChange: 'transform, clip-path' }}
        >
          {/* Full-bleed photography with GSAP scrubbed zoom */}
          {SCENES.map((scene, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={scene.id}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{ opacity: isActive ? 1 : 0 }}
                aria-hidden={!isActive}
              >
                <div
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  className="w-full h-full"
                  style={{ willChange: 'transform' }}
                >
                  <SafeImage
                    src={scene.image}
                    alt={scene.title}
                    fallbackLabel={scene.eyebrow}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/94 via-[#08080A]/45 to-[#08080A]/22" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/86 via-[#08080A]/36 to-transparent" />
              </div>
            );
          })}

          {/* Top scene progress rails */}
          <div className="absolute top-6 inset-x-8 z-20 flex items-center justify-between gap-6">
            <span className="font-mono text-xs text-orange-300 tracking-wide">
              Scroll-Driven Showcase
            </span>
            <div className="flex items-center gap-2">
              {SCENES.map((scene, idx) => (
                <div
                  key={scene.id}
                  className="w-16 h-1 rounded-full bg-white/25 overflow-hidden backdrop-blur-md"
                >
                  <div
                    ref={(el) => {
                      barRefs.current[idx] = el;
                    }}
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-300 origin-left"
                    style={{ transform: 'scaleX(0)', willChange: 'transform' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Narrative Overlay */}
          <div className="absolute bottom-8 inset-x-8 z-20 flex items-end justify-between gap-8">
            <div ref={narrativeRef} className="max-w-xl space-y-3">
              <p className="font-mono text-xs font-semibold text-orange-400 tracking-wide">
                {activeScene.eyebrow}
              </p>
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-white leading-[1.06] tracking-tight">
                {activeScene.title}
              </h2>
              <p className="text-sm lg:text-base text-zinc-200 leading-relaxed max-w-lg">
                {activeScene.summary}
              </p>
            </div>

            <div className="rounded-2xl p-5 shrink-0 flex flex-col gap-4 min-w-[230px] bg-black/45 backdrop-blur-xl border border-white/20 shadow-2xl">
              <div>
                <p className="text-[11px] text-zinc-300">{activeScene.statLabel}</p>
                <p className="mt-1 font-mono text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent tabular-nums">
                  {activeScene.statValue}
                </p>
              </div>
              <MagneticButton
                type="button"
                onClick={() => onInspectProductId(activeScene.productId)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 cursor-pointer btn-sheen whitespace-nowrap"
              >
                <span>Inspect Solution</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
