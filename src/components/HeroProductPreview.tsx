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
    <div className="relative glass-panel rounded-2xl text-ink overflow-hidden flex flex-col h-full min-h-[440px]">
      {/* Ambient internal orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-500/16 blur-3xl"
      />

      {/* Window Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-line bg-soft">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500/85 shrink-0" />
          <div className="w-2.5 h-2.5 rounded-full bg-ink-subtle/35 shrink-0" />
          <div className="w-2.5 h-2.5 rounded-full bg-ink-subtle/35 shrink-0" />
          <span className="ml-2 font-mono text-[11px] text-ink-muted truncate">
            zab.cloud / enterprise-workspace
          </span>
        </div>
        <span className="font-mono text-[10px] text-accent whitespace-nowrap shrink-0">
          Interactive Preview
        </span>
      </div>

      {/* Morphing Sliding-Pill Product Switcher */}
      <div className="relative z-10 px-4 sm:px-5 py-3 border-b border-line-subtle bg-chrome flex items-center justify-between gap-3 overflow-x-auto">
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
              <div className="bg-soft border border-line rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-ink-muted">Net Cash Position</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-ink tabular-nums">
                  ৳ 48.2M
                </p>
                <p className="mt-0.5 text-[11px] text-accent">+12.4% MoM</p>
              </div>
              <div className="bg-soft border border-line rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-ink-muted">Active Orders</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-ink tabular-nums">
                  1,284
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">14 branches</p>
              </div>
              <div className="bg-soft border border-line rounded-xl p-3.5 backdrop-blur-md">
                <p className="text-[11px] text-ink-muted">Mushak 9.1</p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-ink tabular-nums">
                  Synced
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">NBR ready</p>
              </div>
            </div>

            {/* Clean Revenue Velocity Chart */}
            <div className="bg-soft border border-line-subtle rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-ink-soft">
                  Monthly Consolidated Revenue (Illustrative)
                </span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">Q1–Q4</span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 items-end h-24">
                {[38, 44, 42, 56, 52, 68, 63, 74, 71, 84, 79, 94].map((h, i) => (
                  <div
                    key={i}
                    className={`rounded-t-[4px] transition-all duration-400 hover:brightness-110 ${
                      i >= 9
                        ? 'bg-gradient-to-t from-orange-600 to-amber-400'
                        : 'bg-line'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Approval Queue */}
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-ink-muted">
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
                    className="flex items-center justify-between gap-3 bg-soft border border-line hover:border-orange-500/45 rounded-xl px-3.5 py-2.5 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink truncate">{item.title}</p>
                      <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                        {item.amount}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleApprove(item.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer ${
                        done
                          ? 'bg-orange-500/15 text-accent border border-orange-500/40'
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
              <p className="text-xs font-semibold text-accent">NBR-Approved Compliance Engine</p>
              <h3 className="mt-1 text-base font-display font-semibold text-ink">
                Automated Mushak Registers &amp; Tax Reconciliation
              </h3>
            </div>

            <div className="overflow-x-auto border border-line rounded-xl bg-soft">
              <table className="w-full text-left text-xs">
                <thead className="bg-chrome text-ink-muted border-b border-line">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Form</th>
                    <th className="py-2.5 px-3 font-medium">Register Type</th>
                    <th className="py-2.5 px-3 font-medium text-right">Entries</th>
                    <th className="py-2.5 px-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle font-mono tabular-nums">
                  {[
                    { form: '6.1', name: 'Purchase Register', count: '1,420', status: 'Synced' },
                    { form: '6.2', name: 'Sales Register', count: '3,892', status: 'Synced' },
                    { form: '6.3', name: 'Tax Invoice Challan', count: '3,892', status: 'Issued' },
                    { form: '4.3', name: 'Input-Output Coeff.', count: '148', status: 'Verified' },
                    { form: '9.1', name: 'Monthly VAT Return', count: '1', status: 'Ready' },
                  ].map((row) => (
                    <tr key={row.form} className="hover:bg-soft-hover transition-colors">
                      <td className="py-2.5 px-3 text-accent font-semibold">{row.form}</td>
                      <td className="py-2.5 px-3 font-sans text-ink">{row.name}</td>
                      <td className="py-2.5 px-3 text-right text-ink-soft">{row.count}</td>
                      <td className="py-2.5 px-3 text-right font-sans text-ink-soft">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-soft border border-line rounded-xl p-3.5">
                <p className="text-[11px] text-ink-muted">Output VAT Payable</p>
                <p className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                  ৳ 2,418,900
                </p>
              </div>
              <div className="bg-soft border border-line rounded-xl p-3.5">
                <p className="text-[11px] text-ink-muted">Input Tax Rebate</p>
                <p className="mt-1 font-mono text-base font-semibold text-accent tabular-nums">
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
                <p className="text-xs font-semibold text-accent">Offline-Resilient Restaurant POS</p>
                <h3 className="mt-1 text-base font-display font-semibold text-ink">
                  Live Kitchen Display (KDS) Queue
                </h3>
              </div>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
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
                        ? 'bg-chrome border-line-subtle opacity-65'
                        : 'bg-soft border-line hover:border-orange-500/45'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-semibold text-ink">{ticket.table}</span>
                        <span className="font-mono text-accent tabular-nums">{ticket.time}</span>
                      </div>
                      <p className="text-xs text-ink-muted leading-snug">{ticket.items}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleApprove(ticket.id)}
                      className={`w-full py-1.5 text-[11px] font-semibold rounded-lg transition-all active:scale-95 cursor-pointer ${
                        done
                          ? 'bg-orange-500/15 text-accent border border-orange-500/35'
                          : 'bg-chrome border border-line hover:bg-orange-600 hover:border-orange-600 text-ink hover:text-white'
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
              <p className="text-xs font-semibold text-accent">Manufacturing &amp; Production</p>
              <h3 className="mt-1 text-base font-display font-semibold text-ink">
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
                  className="bg-soft border border-line rounded-xl p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-ink truncate">{wo.batch}</span>
                    <span className="font-mono text-accent tabular-nums shrink-0">
                      {wo.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${wo.pct}%` }}
                    />
                  </div>
                  <p className="font-mono text-[11px] text-ink-muted tabular-nums">{wo.qty}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="pt-3 border-t border-line-subtle flex items-center justify-between text-[11px] text-ink-subtle">
          <span>Illustrative interface preview</span>
          <span className="font-mono tabular-nums">Cloud · On-Premise · Hybrid</span>
        </div>
      </div>
    </div>
  );
}
