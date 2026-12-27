import { useState } from 'react';
import { Check } from 'lucide-react';
import { MorphingTabs } from './InteractiveFX';

type PreviewTab = 'overview' | 'vat' | 'pos' | 'mrp';

const TABS: { id: PreviewTab; label: string }[] = [
  { id: 'overview', label: 'ZAB ERP' },
  { id: 'vat', label: 'ZAB VAT' },
  { id: 'pos', label: 'ZAB POS' },
  { id: 'mrp', label: 'Factory MRP' },
];

export function HeroProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});

  const toggleApprove = (id: string) => {
    setApprovedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative glass-panel rounded-2xl text-zinc-100 overflow-hidden flex flex-col h-full min-h-[440px]">
      {/* Top specular shimmer line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* Ambient internal orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-500/18 blur-3xl"
      />

      {/* Window Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/[0.09] bg-white/[0.03]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500/80 shrink-0" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20 shrink-0" />
          <span className="ml-2 font-mono text-[11px] text-zinc-400 truncate">
            zab.cloud / enterprise-workspace
          </span>
        </div>
        <span className="font-mono text-[10px] text-orange-400 whitespace-nowrap shrink-0">
          Interactive Preview
        </span>
      </div>

      {/* Morphing Sliding-Pill Product Switcher */}
      <div className="relative z-10 px-4 sm:px-5 py-3 border-b border-white/[0.07] bg-black/20 flex items-center justify-between gap-3 overflow-x-auto">
        <MorphingTabs
          tabs={TABS}
          activeId={activeTab}
          onChange={setActiveTab}
          ariaLabel="Live software preview modules"
          compact
        />
      </div>

      {/* Live Workspace Body */}
      <div
        className="relative z-10 flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5 animate-panel-enter"
        key={activeTab}
      >
        {activeTab === 'overview' ? (
          <>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-zinc-400">Net Cash Position</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                  ৳ 48.2M
                </p>
                <p className="mt-0.5 text-[11px] text-orange-400">+12.4% MoM</p>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-zinc-400">Active Orders</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                  1,284
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">14 branches</p>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-zinc-400">Mushak 9.1</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                  Synced
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">NBR ready</p>
              </div>
            </div>

            {/* Clean Revenue Velocity Chart */}
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-zinc-300">
                  Monthly Consolidated Revenue (Illustrative)
                </span>
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums">Q1–Q4</span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 items-end h-24">
                {[38, 44, 42, 56, 52, 68, 63, 74, 71, 84, 79, 94].map((h, i) => (
                  <div
                    key={i}
                    className={`rounded-t-[4px] transition-all duration-300 hover:brightness-125 ${
                      i >= 9
                        ? 'bg-gradient-to-t from-orange-600 to-amber-400 shadow-[0_0_16px_rgba(249,115,22,0.45)]'
                        : 'bg-white/15'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Approval Queue */}
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-zinc-400">
                Pending Workflow Approvals — click to test
              </p>
              {[
                { id: 'po-408', title: 'PO-2026-408 · Raw Yarn Import LC', amount: '৳ 1.84M' },
                { id: 'hr-112', title: 'PRL-112 · Factory Shift Payroll Batch', amount: '৳ 3.42M' },
              ].map((item) => {
                const done = !!approvedIds[item.id];
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-white/[0.04] border border-white/[0.09] hover:border-orange-500/40 rounded-xl px-3.5 py-2.5 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-100 truncate">{item.title}</p>
                      <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
                        {item.amount}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleApprove(item.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer ${
                        done
                          ? 'bg-orange-500/15 text-orange-300 border border-orange-500/40'
                          : 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white'
                      }`}
                    >
                      {done ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Approved</span>
                        </>
                      ) : (
                        <span>Approve</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        ) : null}

        {activeTab === 'vat' ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-orange-400">NBR-Approved Compliance Engine</p>
              <h3 className="mt-1 text-base font-display font-semibold text-white">
                Automated Mushak Registers &amp; Tax Reconciliation
              </h3>
            </div>

            <div className="overflow-x-auto border border-white/[0.09] rounded-xl bg-black/20">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.04] text-zinc-400 border-b border-white/[0.09]">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Form</th>
                    <th className="py-2.5 px-3 font-medium">Register Type</th>
                    <th className="py-2.5 px-3 font-medium text-right">Entries</th>
                    <th className="py-2.5 px-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
                  {[
                    { form: '6.1', name: 'Purchase Register', count: '1,420', status: 'Synced' },
                    { form: '6.2', name: 'Sales Register', count: '3,892', status: 'Synced' },
                    { form: '6.3', name: 'Tax Invoice Challan', count: '3,892', status: 'Issued' },
                    { form: '4.3', name: 'Input-Output Coeff.', count: '148', status: 'Verified' },
                    { form: '9.1', name: 'Monthly VAT Return', count: '1', status: 'Ready' },
                  ].map((row) => (
                    <tr key={row.form} className="hover:bg-white/[0.04] transition-colors">
                      <td className="py-2.5 px-3 text-orange-400 font-semibold">{row.form}</td>
                      <td className="py-2.5 px-3 font-sans text-zinc-100">{row.name}</td>
                      <td className="py-2.5 px-3 text-right text-zinc-300">{row.count}</td>
                      <td className="py-2.5 px-3 text-right font-sans text-zinc-300">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5">
                <p className="text-[11px] text-zinc-400">Output VAT Payable</p>
                <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                  ৳ 2,418,900
                </p>
              </div>
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5">
                <p className="text-[11px] text-zinc-400">Input Tax Rebate</p>
                <p className="mt-1 font-mono text-base font-semibold text-orange-400 tabular-nums">
                  ৳ 1,694,250
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'pos' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-orange-400">Offline-Resilient Restaurant POS</p>
                <h3 className="mt-1 text-base font-display font-semibold text-white">
                  Live Kitchen Display (KDS) Queue
                </h3>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                4 Active Tickets
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'kds-104', table: 'Table 08 · Dine-In', items: '2× Grilled Platter, 2× Lime Soda', time: '04:12' },
                { id: 'kds-105', table: 'Order #482 · Delivery', items: '1× Family Combo, 4× Garlic Naan', time: '06:40' },
                { id: 'kds-106', table: 'Table 14 · QR Order', items: '3× Smoked Pasta, 1× Cold Coffee', time: '02:05' },
                { id: 'kds-107', table: 'Counter · Takeaway', items: '2× Chicken Burger, 2× Fries', time: '01:18' },
              ].map((ticket) => {
                const done = !!approvedIds[ticket.id];
                return (
                  <div
                    key={ticket.id}
                    className={`border rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-all duration-200 ${
                      done
                        ? 'bg-white/[0.02] border-white/[0.06] opacity-65'
                        : 'bg-white/[0.05] border-white/[0.1] hover:border-orange-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-semibold text-zinc-100">{ticket.table}</span>
                        <span className="font-mono text-orange-400 tabular-nums">{ticket.time}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-snug">{ticket.items}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleApprove(ticket.id)}
                      className={`w-full py-1.5 text-[11px] font-semibold rounded-lg transition-all active:scale-95 cursor-pointer ${
                        done
                          ? 'bg-orange-500/15 text-orange-300 border border-orange-500/35'
                          : 'bg-white/10 hover:bg-orange-600 text-zinc-100 hover:text-white'
                      }`}
                    >
                      {done ? 'Served ✓' : 'Mark Ready'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {activeTab === 'mrp' ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-orange-400">Manufacturing &amp; Production</p>
              <h3 className="mt-1 text-base font-display font-semibold text-white">
                Batch Yield &amp; Work-Order Tracking
              </h3>
            </div>

            <div className="space-y-3">
              {[
                { batch: 'WO-8821 · Cotton Knit Line A', pct: 92, qty: '4,600 / 5,000 kg' },
                { batch: 'WO-8824 · Packaging Line 2', pct: 74, qty: '14,800 / 20,000 pcs' },
                { batch: 'WO-8829 · Dyeing Batch #19', pct: 58, qty: '1,160 / 2,000 m' },
              ].map((wo) => (
                <div
                  key={wo.batch}
                  className="bg-white/[0.04] border border-white/[0.09] rounded-xl p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-zinc-100 truncate">{wo.batch}</span>
                    <span className="font-mono text-orange-400 tabular-nums shrink-0">
                      {wo.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500"
                      style={{ width: `${wo.pct}%` }}
                    />
                  </div>
                  <p className="font-mono text-[11px] text-zinc-400 tabular-nums">{wo.qty}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-zinc-500">
          <span>Illustrative interface preview</span>
          <span className="font-mono tabular-nums">Cloud · On-Premise · Hybrid</span>
        </div>
      </div>
    </div>
  );
}
