import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  Layers,
  Building2,
  BookOpen,
  FileText,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  COMPANY_INFO,
  INDUSTRIES,
  NEWS_AND_EVENTS,
  PRODUCTS,
  SERVICES,
  type ProductItem,
} from '../data/siteData';
import type { ActiveModal } from './StandaloneModals';

interface CommandItem {
  id: string;
  group: 'Actions' | 'Products' | 'Industries' | 'Services' | 'Insights';
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof Layers;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onSelectIndustry: (industryId: string) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onJumpTo: (sectionId: string, demoProduct?: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProduct,
  onSelectIndustry,
  onOpenModal,
  onJumpTo,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'act-demo',
        group: 'Actions',
        title: 'Book a Live ERP Demo',
        subtitle: 'Jump directly to consultation scheduling',
        keywords: 'demo contact consultation call sales',
        icon: Sparkles,
        run: () => onJumpTo('contact', 'ZAB ERP'),
      },
      {
        id: 'act-estimator',
        group: 'Actions',
        title: 'Open Solution Estimator',
        subtitle: 'Estimate ZAB edition & go-live window',
        keywords: 'calculator cost timeline price estimator scope',
        icon: Sparkles,
        run: () => onJumpTo('estimator'),
      },
      {
        id: 'act-team',
        group: 'Actions',
        title: 'Explore Engineering Team Directory (35+)',
        subtitle: 'Leadership & Dhaka product team roster',
        keywords: 'team engineers tanvir sharafi directory staff',
        icon: Users,
        run: () => onOpenModal({ type: 'team' }),
      },
      {
        id: 'act-qms',
        group: 'Actions',
        title: 'QMS Policy PDF (ISO 9001:2015)',
        subtitle: 'Open bundled local policy document',
        keywords: 'iso 9001 quality policy pdf document',
        icon: FileText,
        run: () => {
          const a = document.createElement('a');
          a.href = COMPANY_INFO.policies.qms;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
      {
        id: 'act-isms',
        group: 'Actions',
        title: 'ISMS Policy PDF (ISO 27001)',
        subtitle: 'Open bundled security policy document',
        keywords: 'iso 27001 security policy pdf document',
        icon: FileText,
        run: () => {
          const a = document.createElement('a');
          a.href = COMPANY_INFO.policies.isms;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
    ];

    const products: CommandItem[] = PRODUCTS.map((p) => ({
      id: `prod-${p.id}`,
      group: 'Products',
      title: p.name,
      subtitle: p.tagline,
      keywords: `${p.categoryLabel} ${p.compliance ?? ''} ${p.modules.join(' ')}`,
      icon: Layers,
      run: () => onSelectProduct(p),
    }));

    const industries: CommandItem[] = INDUSTRIES.map((ind) => ({
      id: `ind-${ind.id}`,
      group: 'Industries',
      title: ind.name,
      subtitle: ind.headline,
      keywords: `${ind.recommended.join(' ')} ${ind.clients.join(' ')}`,
      icon: Building2,
      run: () => {
        onSelectIndustry(ind.id);
        onJumpTo('industries');
      },
    }));

    const services: CommandItem[] = SERVICES.map((s) => ({
      id: `svc-${s.number}`,
      group: 'Services',
      title: s.title,
      subtitle: s.summary,
      keywords: s.deliverables.join(' '),
      icon: Layers,
      run: () => onJumpTo('services'),
    }));

    const insights: CommandItem[] = [
      ...BLOG_POSTS.map((post, idx) => ({
        id: `blog-${idx}`,
        group: 'Insights' as const,
        title: post.title,
        subtitle: `Article · ${post.readTime}`,
        keywords: `${post.author} ${post.excerpt} ${post.relatedProduct}`,
        icon: BookOpen,
        run: () => onOpenModal({ type: 'article', index: idx }),
      })),
      ...NEWS_AND_EVENTS.map((item, idx) => ({
        id: `news-${idx}`,
        group: 'Insights' as const,
        title: item.title,
        subtitle: item.category,
        keywords: item.summary,
        icon: BookOpen,
        run: () => onOpenModal({ type: 'news', index: idx }),
      })),
    ];

    return [...actions, ...products, ...industries, ...services, ...insights];
  }, [onSelectProduct, onSelectIndustry, onOpenModal, onJumpTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 14);
    return commands
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#0E0E12]/90 backdrop-blur-2xl border border-white/15 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(249,115,22,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden animate-panel-enter">
        {/* Search header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-orange-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to any ZAB product, industry, article, or action..."
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-[54vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-400">
              No matches for “{query}”. Try “VAT”, “Brokerage”, “Hospital”, or “Demo”.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-4 px-3.5 py-3 rounded-xl text-left transition-all duration-150 cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-orange-600/25 to-amber-500/10 border border-orange-500/40'
                          : 'border border-transparent hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-orange-500/25 text-orange-300'
                              : 'bg-white/[0.06] text-zinc-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{item.title}</p>
                          <p className="text-xs text-zinc-400 truncate">{item.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline font-mono text-[10px] text-zinc-500">
                          {item.group}
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 transition-all ${
                            active ? 'text-orange-400 translate-x-0.5' : 'text-zinc-600'
                          }`}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer hints */}
        <div className="px-5 py-2.5 border-t border-white/[0.08] bg-black/30 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span className="text-orange-400/90">ZAB Quick Navigator</span>
        </div>
      </div>
    </div>
  );
}
