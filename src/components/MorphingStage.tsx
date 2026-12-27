import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { MagneticButton } from './InteractiveFX';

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
  const [progress, setProgress] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduceMotion(prefersReduced);
    if (prefersReduced) return;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = -rect.top / scrollable;
      setProgress(Math.min(Math.max(raw, 0), 1));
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
  }, []);

  // Morph container from compact rounded capsule into full widescreen showcase
  const entry = Math.min(progress / 0.22, 1);
  const easedEntry = 1 - Math.pow(1 - entry, 3);
  const scale = reduceMotion ? 1 : 0.88 + easedEntry * 0.12;
  const radius = reduceMotion ? 20 : 38 - easedEntry * 20;

  const activeIdx = Math.min(
    SCENES.length - 1,
    Math.floor(progress * SCENES.length)
  );
  const activeScene = SCENES[activeIdx];

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive industry transformation stage"
      className="relative hidden md:block h-[240vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 lg:px-10">
        <div
          className="relative max-w-7xl w-full h-[76vh] max-h-[680px] mx-auto overflow-hidden glass-panel border-white/15 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] will-change-transform"
          style={{
            transform: `scale(${scale})`,
            borderRadius: `${radius}px`,
            transition: 'border-radius 90ms linear, transform 90ms linear',
          }}
        >
          {/* Cross-fading full-bleed real photography with scroll-driven subtle zoom */}
          {SCENES.map((scene, idx) => {
            const isActive = idx === activeIdx;
            const localZoom = 1.04 + (progress * 0.12) * (idx === 1 ? 0.9 : 1);
            return (
              <div
                key={scene.id}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{ opacity: isActive ? 1 : 0 }}
                aria-hidden={!isActive}
              >
                <SafeImage
                  src={scene.image}
                  alt={scene.title}
                  fallbackLabel={scene.eyebrow}
                  className="w-full h-full object-cover will-change-transform"
                  style={{
                    transform: reduceMotion ? undefined : `scale(${localZoom})`,
                    transition: 'transform 160ms linear',
                  }}
                />
                {/* Deep obsidian editorial vignette for guaranteed crisp white text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/50 to-[#08080A]/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/88 via-[#08080A]/40 to-transparent" />
              </div>
            );
          })}

          {/* Top scene selector progress dots/rails */}
          <div className="absolute top-6 inset-x-8 z-20 flex items-center justify-between gap-6">
            <span className="font-mono text-xs text-orange-300 tracking-wide">
              Scroll-Driven Showcase
            </span>
            <div className="flex items-center gap-2">
              {SCENES.map((scene, idx) => {
                const segStart = idx / SCENES.length;
                const segWidth = 1 / SCENES.length;
                const fill = Math.min(Math.max((progress - segStart) / segWidth, 0), 1);
                return (
                  <div
                    key={scene.id}
                    className="w-16 h-1 rounded-full bg-white/20 overflow-hidden backdrop-blur-md"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-300 origin-left"
                      style={{
                        transform: `scaleX(${fill})`,
                        transition: 'transform 80ms linear',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Frosted Kinetic Narrative Dock */}
          <div className="absolute bottom-8 inset-x-8 z-20 flex items-end justify-between gap-8">
            <div
              key={activeScene.id}
              className="max-w-xl animate-panel-enter space-y-3"
            >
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

            <div className="glass-panel rounded-2xl p-5 shrink-0 flex flex-col gap-4 min-w-[230px] border-white/20">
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
