import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MagneticButton, MorphingTabs, TiltGlassCard } from './InteractiveFX';

type DeploymentOption = 'Cloud' | 'On-Premise' | 'Hybrid';

const SECTOR_OPTIONS = [
  'Manufacturing',
  'Pharmaceuticals',
  'Textile & Garments',
  'Retail & Supermarkets',
  'Capital Market Brokerage',
  'Hospital & Healthcare',
  'Hospitality & Dining',
  'Trading & FMCG',
];

const DEPLOYMENT_TABS: { id: DeploymentOption; label: string }[] = [
  { id: 'Cloud', label: 'Cloud' },
  { id: 'On-Premise', label: 'On-Premise' },
  { id: 'Hybrid', label: 'Hybrid' },
];

interface SolutionEstimatorProps {
  onApplyRecommendation: (product: string, deployment: DeploymentOption, note: string) => void;
}

export function SolutionEstimator({ onApplyRecommendation }: SolutionEstimatorProps) {
  const [users, setUsers] = useState(45);
  const [sector, setSector] = useState('Manufacturing');
  const [deployment, setDeployment] = useState<DeploymentOption>('Cloud');
  const [needsVat, setNeedsVat] = useState(true);
  const [needsMobile, setNeedsMobile] = useState(false);

  const estimate = useMemo(() => {
    let edition = 'ZAB ERP';
    let weeksMin = 10;
    let weeksMax = 14;
    let rationale = 'Balanced multi-department ERP suite with centralized reporting.';
    const modules: string[] = ['Finance & Accounts', 'Inventory & Warehouse', 'Procurement & SCM'];

    if (sector === 'Capital Market Brokerage') {
      edition = 'ZAB Brokerage';
      weeksMin = 6;
      weeksMax = 10;
      rationale = 'DSE and CSE enlisted brokerage engine with CDBL and BO compliance built in.';
      modules.length = 0;
      modules.push('DSE/CSE Trade Sync', 'CDBL & Margin Control', 'Client Ledger & BSEC Reports');
    } else if (sector === 'Hospital & Healthcare') {
      edition = 'ZAB Medisuit';
      weeksMin = 10;
      weeksMax = 16;
      rationale = 'End-to-end clinical, diagnostic, pharmacy, and inpatient billing suite.';
      modules.length = 0;
      modules.push('OPD & IPD Management', 'Pathology & Lab Sync', 'Pharmacy & Corporate Billing');
    } else if (sector === 'Retail & Supermarkets') {
      edition = 'ZAB Retail';
      weeksMin = 6;
      weeksMax = 10;
      rationale = 'Centralized outlet pricing, barcode stock transfers, and loyalty engine.';
      modules.push('Multi-Outlet POS', 'SKU Matrix & Promotions');
    } else if (sector === 'Hospitality & Dining') {
      edition = 'ZAB Hotels & ZAB POS';
      weeksMin = 5;
      weeksMax = 9;
      rationale = 'Unified guest folio, housekeeping, QR dining, and back-office accounting.';
      modules.length = 0;
      modules.push('Front-Desk & Reservations', 'QR Dining & KOT', 'Night Audit Accounting');
    } else if (users <= 20) {
      edition = 'ZAB Lite';
      weeksMin = 4;
      weeksMax = 6;
      rationale = 'Streamlined SME foundation that upgrades smoothly to full ZAB ERP as you grow.';
      modules.push('Sales & Order Billing');
    } else {
      modules.push('HR & Biometric Payroll');
      if (sector === 'Manufacturing' || sector === 'Textile & Garments' || sector === 'Pharmaceuticals') {
        modules.push('MRP & Production Costing');
        weeksMin += 2;
        weeksMax += 4;
      }
      if (sector === 'Pharmaceuticals') {
        modules.push('ZAB LIMS (QA/QC Lab)');
      }
      if (users > 150) {
        weeksMin += 2;
        weeksMax += 4;
        rationale = 'Multi-entity enterprise deployment with consolidated reporting and governance.';
      }
    }

    if (deployment === 'Hybrid') {
      weeksMin += 1;
      weeksMax += 2;
    }

    if (needsVat && !modules.includes('ZAB VAT (NBR Approved)')) {
      modules.push('ZAB VAT (NBR Approved)');
    }
    if (needsMobile && !modules.includes('ZAB BMS / Salesforce App')) {
      modules.push('ZAB BMS / Salesforce App');
    }

    return { edition, weeksMin, weeksMax, rationale, modules };
  }, [users, sector, deployment, needsVat, needsMobile]);

  const handleSend = () => {
    const summary = `Estimated ${users} active users in ${sector}. Add-ons: ${[
      needsVat ? 'NBR VAT (Mushak)' : null,
      needsMobile ? 'Mobile companion apps' : null,
    ]
      .filter(Boolean)
      .join(', ') || 'Core modules only'}. Suggested timeline: ${estimate.weeksMin}–${estimate.weeksMax} weeks.`;
    onApplyRecommendation(estimate.edition, deployment, summary);
  };

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative border-y border-white/[0.08] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold text-orange-400 tracking-wide mb-2">
                Solution Configurator
              </p>
              <h2
                id="estimator-heading"
                className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-[1.15]"
              >
                Estimate your ZAB edition and rollout window.
              </h2>
              <p className="mt-3 text-[15px] text-zinc-400 leading-relaxed max-w-xl">
                Adjust team size, sector, and deployment preferences to preview a tailored module
                stack before speaking with our implementation engineers.
              </p>
            </div>

            {/* Active Users Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="user-count-slider" className="text-sm font-semibold text-zinc-100">
                  Concurrent Software Users
                </label>
                <span className="font-mono text-base font-semibold text-orange-400 tabular-nums">
                  {users >= 300 ? '300+ users' : `${users} users`}
                </span>
              </div>
              <input
                id="user-count-slider"
                type="range"
                min={5}
                max={300}
                step={5}
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="orange-slider"
              />
              <div className="flex justify-between text-xs text-zinc-500 font-mono tabular-nums">
                <span>5</span>
                <span>75</span>
                <span>150</span>
                <span>225</span>
                <span>300+</span>
              </div>
            </div>

            {/* Industry Sector Selection */}
            <div className="space-y-3">
              <label htmlFor="estimator-sector" className="block text-sm font-semibold text-zinc-100">
                Primary Business Sector
              </label>
              <select
                id="estimator-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="glass-input w-full h-11 px-4 rounded-xl text-sm font-medium"
              >
                {SECTOR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Deployment Model Morphing Segmented Control */}
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-zinc-100">
                Preferred Deployment Model
              </span>
              <MorphingTabs
                tabs={DEPLOYMENT_TABS}
                activeId={deployment}
                onChange={setDeployment}
                ariaLabel="Deployment model"
              />
            </div>

            {/* Optional Add-ons */}
            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={needsVat}
                  onChange={(e) => setNeedsVat(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 rounded cursor-pointer"
                />
                <span>Include NBR-Approved ZAB VAT</span>
              </label>

              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={needsMobile}
                  onChange={(e) => setNeedsMobile(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 rounded cursor-pointer"
                />
                <span>Include Mobile Apps (BMS / Salesforce)</span>
              </label>
            </div>
          </div>

          {/* Live 3D Tilt Liquid-Glass Recommendation Card */}
          <div className="lg:col-span-5">
            <TiltGlassCard maxTilt={5} className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                    <span>Recommended Edition</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-orange-400">{deployment}</span>
                  </div>
                  <h3 className="mt-2 text-3xl font-display font-bold tracking-tight text-white">
                    {estimate.edition}
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                    {estimate.rationale}
                  </p>

                  <div className="mt-6 py-5 border-y border-white/10 flex items-baseline justify-between gap-4">
                    <span className="text-xs font-medium text-zinc-400">
                      Estimated Go-Live Window
                    </span>
                    <span className="font-mono text-2xl font-semibold text-orange-400 tabular-nums">
                      {estimate.weeksMin}–{estimate.weeksMax} Weeks
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold text-zinc-400 mb-3">
                      Suggested Module Stack
                    </p>
                    <ul className="space-y-2.5">
                      {estimate.modules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2.5 text-sm text-zinc-100">
                          <Check className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <MagneticButton
                  type="button"
                  onClick={handleSend}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer btn-sheen"
                >
                  <span>Request Proposal for This Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </TiltGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
