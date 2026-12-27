import { useState } from 'react';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { ERP_MODULES, INTEGRATION_NODES } from '../data/siteData';
import { MagneticButton, MorphingTabs, TiltGlassCard } from './InteractiveFX';

interface ErpWorkbenchProps {
  onRequestModuleDemo: (moduleLabel: string) => void;
}

export function ErpWorkbench({ onRequestModuleDemo }: ErpWorkbenchProps) {
  const [activeId, setActiveId] = useState(ERP_MODULES[0].id);
  const current = ERP_MODULES.find((m) => m.id === activeId) ?? ERP_MODULES[0];

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative py-20 sm:py-28 border-y border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-orange-400 tracking-wide mb-3">
            Interactive Architecture
          </p>
          <h2
            id="architecture-heading"
            className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-[1.15]"
          >
            Inspect how ZAB ERP connects every department in real time.
          </h2>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed max-w-xl">
            Select a module below to explore its approval workflow, operational controls, and
            benchmark impact across Bangladeshi enterprises.
          </p>
        </div>

        {/* Morphing Sliding-Pill Module Selector */}
        <div className="mt-10 overflow-x-auto pb-1">
          <MorphingTabs
            tabs={ERP_MODULES.map((mod) => ({ id: mod.id, label: mod.label }))}
            activeId={activeId}
            onChange={setActiveId}
            ariaLabel="ZAB ERP Modules"
          />
        </div>

        {/* Active Module Content */}
        <div
          key={current.id}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-panel-enter"
        >
          {/* Left: Narrative, Capabilities & Workflow */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="text-2xl sm:text-[26px] font-display font-semibold text-white leading-snug tracking-tight">
                {current.title}
              </h3>
              <p className="mt-3 text-[15px] text-zinc-300 leading-relaxed">
                {current.description}
              </p>
            </div>

            <ul className="space-y-3 border-t border-white/10 pt-6">
              {current.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-zinc-200">
                  <Check className="w-4 h-4 text-orange-400 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Transaction Flow */}
            <div className="pt-2">
              <p className="text-xs font-medium text-zinc-400 mb-4">Standard Approval Flow</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {current.workflowSteps.map((step, index) => (
                  <div
                    key={step}
                    className="glass-card rounded-xl px-3.5 py-3"
                  >
                    <span className="font-mono text-[11px] text-orange-400 tabular-nums">
                      0{index + 1}
                    </span>
                    <p className="mt-1 text-xs font-medium text-zinc-100 leading-snug">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <MagneticButton
              type="button"
              onClick={() => onRequestModuleDemo(`ZAB ERP – ${current.label}`)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer whitespace-nowrap btn-sheen"
            >
              <span>Schedule {current.label} Walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Right: 3D Tilt Liquid-Glass Metrics Panel */}
          <div className="lg:col-span-6">
            <TiltGlassCard maxTilt={5} className="rounded-2xl p-6 sm:p-8 glass-panel">
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-white/10">
                  {current.sampleMetrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-xs text-zinc-400 leading-snug">{metric.label}</p>
                      <p className="mt-2 font-mono text-2xl font-semibold text-white tabular-nums tracking-tight">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs text-orange-400">{metric.delta}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-zinc-100">
                      Control Coverage Profile
                    </h4>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">0–100%</span>
                  </div>

                  <div className="space-y-4">
                    {current.distributionBars.map((bar) => (
                      <div key={bar.label}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-zinc-300">{bar.label}</span>
                          <span className="font-mono text-white tabular-nums font-medium">
                            {bar.value}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400 shadow-[0_0_14px_rgba(249,115,22,0.5)] transition-all duration-500 ease-out"
                            style={{ width: `${bar.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-zinc-500 pt-2">{current.unitNote}</p>
                </div>
              </div>
            </TiltGlassCard>
          </div>
        </div>

        {/* Connected Platform Ecosystem Strip */}
        <div className="mt-16 pt-12 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-orange-400 shrink-0" />
              <h3 className="text-sm font-display font-semibold text-white">
                Connected Integration Ecosystem
              </h3>
            </div>
            <p className="text-xs text-zinc-400">
              Hardware, statutory exchanges, and mobile apps synchronized to one database
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INTEGRATION_NODES.map((node) => (
              <div
                key={node.label}
                className="glass-card rounded-xl px-4 py-3.5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="text-xs font-semibold text-zinc-100">{node.label}</p>
                <p className="mt-0.5 text-[11px] text-zinc-400">{node.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
