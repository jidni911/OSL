import { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ChevronDown,
  ShieldCheck,
  Check,
  X,
  Users,
  Code2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  MEDIA_ASSETS,
  ORIGINAL_ASSETS,
  CLIENT_LOGOS,
  FULL_TEAM_MEMBERS,
  IMPACT_BENCHMARKS,
  PRODUCTS,
  SERVICES,
  INDUSTRIES,
  NOTABLE_CLIENTS,
  LEADERSHIP,
  ENGINEERING_DISCIPLINES,
  NEWS_AND_EVENTS,
  BLOG_POSTS,
  FAQS,
  type ProductCategory,
  type ProductItem,
  type TeamGroup,
} from './data/siteData';
import { Header } from './components/Header';
import { HeroProductPreview } from './components/HeroProductPreview';
import { SafeImage } from './components/SafeImage';
import { ProductDrawer } from './components/ProductDrawer';
import { ErpWorkbench } from './components/ErpWorkbench';
import { SolutionEstimator } from './components/SolutionEstimator';
import { ContactSection } from './components/ContactSection';
import { Reveal, AnimatedCounter, AnimatedBar, ClientMarquee } from './components/Motion';
import { StandaloneModals, type ActiveModal } from './components/StandaloneModals';
import {
  CursorAura,
  MagneticButton,
  MorphingTabs,
  TiltGlassCard,
} from './components/InteractiveFX';
import { HorizontalJourney } from './components/HorizontalJourney';
import { MorphingStage } from './components/MorphingStage';
import { MorphingText, KineticTicker } from './components/MorphingText';
import { CommandPalette } from './components/CommandPalette';
import { QuickDock } from './components/QuickDock';

const HERO_MORPH_WORDS = [
  'entire operation',
  'finance & VAT',
  'factory floor',
  'retail chain',
  'brokerage desk',
];

const TICKER_ITEMS = [
  'ZAB ERP',
  'NBR VAT',
  'DSE BROKERAGE',
  'ZAB POS',
  'ZAB MEDISUIT',
  'ZAB BMS',
  'ISO 27001',
  '850+ CLIENTS',
];

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'core', label: 'Core ERP' },
  { id: 'verticals', label: 'Industry Verticals' },
  { id: 'compliance', label: 'Compliance & Mobile' },
];

const TEAM_GROUP_TABS: { id: TeamGroup; label: string }[] = [
  { id: 'all', label: `All (${FULL_TEAM_MEMBERS.length})` },
  { id: 'erp', label: 'ERP & Core' },
  { id: 'mobile', label: 'Mobile & Apps' },
  { id: 'qa-pm', label: 'Project & QA' },
  { id: 'business', label: 'Growth & Gov' },
];

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [productQuery, setProductQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id);
  const [expandedService, setExpandedService] = useState<string>(SERVICES[0].number);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [teamGroup, setTeamGroup] = useState<TeamGroup>('all');

  const [leadProduct, setLeadProduct] = useState('');
  const [leadDeployment, setLeadDeployment] = useState('');
  const [leadMessage, setLeadMessage] = useState('');

  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroConsoleRef = useRef<HTMLDivElement>(null);

  // Sync theme to document root, localStorage & mobile browser chrome
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('osl-theme', theme);
    } catch {
      // Ignore storage failures
    }
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = theme === 'light' ? '#F8F6F2' : '#08080A';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      showToast(next === 'light' ? 'Switched to Light Glass theme.' : 'Switched to Dark Glass theme.');
      return next;
    });
  };

  // Dynamic canonical & og:url resolution for SEO
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Silky damped rAF lerp hero parallax & 3D perspective tilt (pauses automatically when settled)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let targetFactor = 0;
    let currentFactor = 0;
    let rafId = 0;
    let running = false;

    const applyTransforms = (factor: number) => {
      if (heroCopyRef.current) {
        heroCopyRef.current.style.transform = `translate3d(0, ${(-factor * 34).toFixed(2)}px, 0)`;
        heroCopyRef.current.style.opacity = Math.max(0.28, 1 - factor * 0.52).toFixed(3);
      }

      if (heroConsoleRef.current) {
        const rx = (1 - factor) * 4.2 - 1.8;
        const ry = factor * -2.6;
        const ty = -factor * 16;
        const sc = 1 - factor * 0.036;
        heroConsoleRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      }
    };

    const tick = () => {
      currentFactor += (targetFactor - currentFactor) * 0.12;
      const settled = Math.abs(targetFactor - currentFactor) < 0.0005;
      if (settled) currentFactor = targetFactor;

      applyTransforms(currentFactor);

      if (settled) {
        running = false;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const readScroll = () => {
      targetFactor = Math.min(Math.max(window.scrollY / 650, 0), 1);
      startLoop();
    };

    targetFactor = Math.min(Math.max(window.scrollY / 650, 0), 1);
    currentFactor = targetFactor;
    applyTransforms(currentFactor);
    window.addEventListener('scroll', readScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScroll);
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2600);
  };

  const scrollToContact = (product = '', deployment = '', note = '') => {
    setActiveProduct(null);
    if (product) setLeadProduct(product);
    if (deployment) setLeadDeployment(deployment);
    if (note) setLeadMessage(note);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.idealFor.toLowerCase().includes(q) ||
        product.modules.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, productQuery]);

  const filteredTeam = useMemo(() => {
    if (teamGroup === 'all') return FULL_TEAM_MEMBERS;
    return FULL_TEAM_MEMBERS.filter((m) => m.group === teamGroup);
  }, [teamGroup]);

  const currentIndustry =
    INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];

  return (
    <div id="top" className="relative min-h-screen bg-canvas text-ink overflow-x-clip">
      {/* FIXED LIQUID-GLASS AMBIENT BACKDROP (Adapts seamlessly to Light & Dark) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="morph-blob-a absolute -top-40 -right-24 w-[720px] h-[720px]"
          style={{
            opacity: 'var(--blob-opacity-1)',
            background:
              'radial-gradient(circle at 42% 42%, rgba(249, 115, 22, 0.42) 0%, rgba(251, 146, 60, 0.16) 38%, transparent 68%)',
            transition: 'opacity 500ms ease',
          }}
        />
        <div
          className="morph-blob-b absolute top-[40%] -left-48 w-[680px] h-[680px]"
          style={{
            opacity: 'var(--blob-opacity-2)',
            background:
              'radial-gradient(circle at 58% 50%, rgba(251, 146, 60, 0.36) 0%, rgba(234, 88, 12, 0.14) 38%, transparent 68%)',
            transition: 'opacity 500ms ease',
          }}
        />
        <div
          className="morph-blob-a absolute -bottom-44 right-[18%] w-[620px] h-[620px]"
          style={{
            opacity: 'var(--blob-opacity-3)',
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.32) 0%, rgba(234, 88, 12, 0.12) 42%, transparent 68%)',
            animationDelay: '-8s',
            transition: 'opacity 500ms ease',
          }}
        />
        <div className="absolute inset-0 bg-glass-grid opacity-75" />
        <div className="absolute inset-0 bg-noise opacity-35" />
      </div>

      {/* Desktop Ambient Cursor Aura */}
      <CursorAura />

      <div className="relative z-10">
        <Header onBookDemo={() => scrollToContact('ZAB ERP')} />

        <main>
          {/* 1. SILKY SCROLL-DRIVEN LIQUID-GLASS HERO */}
          <section
            aria-labelledby="hero-heading"
            className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 border-b border-line-subtle"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Copy Column with Inertial Parallax */}
                <div
                  ref={heroCopyRef}
                  className="lg:col-span-5 flex flex-col justify-center"
                  style={{ willChange: 'transform, opacity' }}
                >
                  <p
                    className="text-xs font-semibold text-accent tracking-wide mb-4 animate-hero-rise"
                    style={{ animationDelay: '40ms' }}
                  >
                    Orange Solutions Ltd. · {COMPANY_INFO.brandAlias}
                  </p>

                  <h1
                    id="hero-heading"
                    className="text-[clamp(2.35rem,4.3vw,3.85rem)] font-display font-bold tracking-[-0.03em] leading-[1.05] text-ink animate-hero-rise"
                    style={{ animationDelay: '110ms' }}
                  >
                    Enterprise ERP built to run your{' '}
                    <MorphingText words={HERO_MORPH_WORDS} />{' '}
                    in real time.
                  </h1>

                  <p
                    className="mt-5 text-[15px] sm:text-base text-ink-soft leading-relaxed max-w-[52ch] animate-hero-rise"
                    style={{ animationDelay: '190ms' }}
                  >
                    One centralized platform uniting finance, inventory, HR, manufacturing,
                    NBR-approved VAT, DSE brokerage, retail POS, and hospital operations—engineered
                    in Dhaka for 850+ growing organizations.
                  </p>

                  <div
                    className="mt-8 flex flex-wrap items-center gap-3.5 animate-hero-rise"
                    style={{ animationDelay: '260ms' }}
                  >
                    <MagneticButton
                      type="button"
                      onClick={() => scrollToContact('ZAB ERP')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer whitespace-nowrap btn-sheen"
                    >
                      <span>Request Live Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>

                    <a
                      href="#products"
                      className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-ink glass-card rounded-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Explore 13 Products
                    </a>
                  </div>

                  <div
                    className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted animate-hero-rise"
                    style={{ animationDelay: '330ms' }}
                  >
                    <span>ISO 9001:2015</span>
                    <span aria-hidden="true">·</span>
                    <span>ISO 27001</span>
                    <span aria-hidden="true">·</span>
                    <span>D&amp;B {COMPANY_INFO.dunsNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>DSE &amp; CSE Enlisted</span>
                  </div>
                </div>

                {/* Right Live Interactive Console with Inertial 3D Perspective Tilt */}
                <div
                  ref={heroConsoleRef}
                  className="lg:col-span-7 animate-hero-rise"
                  style={{ animationDelay: '180ms', willChange: 'transform' }}
                >
                  <HeroProductPreview />
                </div>
              </div>

              {/* Verified Scale Metrics Strip */}
              <Reveal delay={120}>
                <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  {[
                    { target: 850, suffix: '+', label: 'Happy enterprise & SME clients', dur: 1100 },
                    { target: 850, suffix: '+', label: 'Software implementations delivered', dur: 1250 },
                    { target: 18, suffix: '+', label: 'Years of ZAB engineering heritage', dur: 900 },
                    { target: 70, suffix: '+', label: 'Engineers, QA & ERP consultants', dur: 1000 },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-card rounded-2xl p-5 sm:p-6">
                      <p className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                        <AnimatedCounter
                          target={stat.target}
                          suffix={stat.suffix}
                          durationMs={stat.dur}
                        />
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Kinetic Typographic Ticker */}
          <KineticTicker items={TICKER_ITEMS} />

          {/* 2. INERTIAL SCROLL-DRIVEN HORIZONTAL SUITE JOURNEY */}
          <HorizontalJourney products={PRODUCTS} onInspect={setActiveProduct} />

          {/* 2B. INERTIAL SCROLL-DRIVEN EXPANDING GLASS STAGE */}
          <MorphingStage
            onInspectProductId={(productId) => {
              const found = PRODUCTS.find((p) => p.id === productId);
              if (found) setActiveProduct(found);
            }}
          />

          {/* Opposing Kinetic Ribbon */}
          <KineticTicker items={[...TICKER_ITEMS].reverse()} reverse />

          {/* 3. INTERACTIVE ZAB SOFTWARE SUITE BENTO GRID */}
          <section
            id="products"
            aria-labelledby="products-heading"
            className="relative py-20 sm:py-28 border-t border-line-subtle"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                    The ZAB Software Suite
                  </p>
                  <h2
                    id="products-heading"
                    className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink leading-[1.15]"
                  >
                    Purpose-built software products for every business function.
                  </h2>
                  <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                    Filter by category or search capabilities across all 13 Orange Solutions
                    applications, including ZAB ERP, NBR-approved ZAB VAT, DSE-enlisted ZAB
                    Brokerage, ZAB POS, and ZAB BMS.
                  </p>
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="Search products or modules"
                    aria-label="Search ZAB products or modules"
                    className="glass-input w-full h-11 pl-10 pr-9 rounded-xl text-sm"
                  />
                  {productQuery ? (
                    <button
                      type="button"
                      onClick={() => setProductQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-subtle hover:text-ink cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between flex-wrap gap-4 pb-6 border-b border-line">
                <MorphingTabs
                  tabs={CATEGORY_TABS}
                  activeId={selectedCategory}
                  onChange={setSelectedCategory}
                  ariaLabel="Filter products by category"
                />

                <span className="text-xs text-ink-muted font-mono tabular-nums">
                  {filteredProducts.length} of {PRODUCTS.length} applications
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-16 text-center glass-card border-dashed rounded-2xl mt-8">
                  <p className="text-base font-medium text-ink">
                    No products matched “{productQuery}”.
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Try searching for Mushak, KDS, brokerage, LIMS, facility, or payroll.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProductQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-4 px-4 py-2 text-sm font-medium text-accent hover:bg-orange-500/10 rounded-xl transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  key={`${selectedCategory}-${productQuery}`}
                  className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredProducts.map((product, idx) => {
                    const isWideHeroCard =
                      product.id === 'zab-erp' && selectedCategory === 'all' && !productQuery;
                    return (
                      <div
                        key={product.id}
                        style={{ animationDelay: `${Math.min(idx * 35, 260)}ms` }}
                        className={`animate-card-pop ${
                          isWideHeroCard ? 'md:col-span-2 lg:col-span-2' : ''
                        }`}
                      >
                        <TiltGlassCard
                          maxTilt={isWideHeroCard ? 3 : 5}
                          className="group h-full rounded-2xl p-6"
                        >
                          <div className="flex flex-col justify-between h-full">
                            <div
                              className={
                                isWideHeroCard
                                  ? 'grid grid-cols-1 sm:grid-cols-12 gap-6 items-start'
                                  : ''
                              }
                            >
                              <div className={isWideHeroCard ? 'sm:col-span-7' : ''}>
                                <div className="flex items-center gap-2 text-xs text-ink-muted mb-3">
                                  <span>{product.categoryLabel}</span>
                                  {product.compliance ? (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-accent font-semibold">
                                        {product.compliance}
                                      </span>
                                    </>
                                  ) : null}
                                </div>

                                <h3 className="text-xl sm:text-2xl font-display font-bold text-ink tracking-tight group-hover:text-accent transition-colors">
                                  {product.name}
                                </h3>

                                <p className="mt-1.5 text-sm font-medium text-accent leading-snug">
                                  {product.tagline}
                                </p>

                                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                                  {product.summary}
                                </p>

                                <p className="mt-4 text-xs text-ink-subtle">
                                  {product.deployment.join(' · ')}
                                </p>
                              </div>

                              {isWideHeroCard ? (
                                <div className="sm:col-span-5 bg-chrome border border-line text-ink rounded-xl p-4 space-y-2.5 backdrop-blur-md">
                                  <p className="font-mono text-[10px] text-accent font-semibold">
                                    CORE MODULES MAP
                                  </p>
                                  {[
                                    'Finance, FAA & Budget',
                                    'Procurement & Import LC',
                                    'Inventory & Multi-Warehouse',
                                    'Manufacturing, BOM & MRP',
                                    'CRM, Sales & Invoicing',
                                    'HRM & Automated Payroll',
                                  ].map((m) => (
                                    <div
                                      key={m}
                                      className="flex items-center justify-between text-xs border-b border-line-subtle pb-1.5 last:border-b-0 last:pb-0"
                                    >
                                      <span>{m}</span>
                                      <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                                    </div>
                                  ))}
                                </div>
                              ) : null}
                            </div>

                            <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4">
                              <span className="font-mono text-xs text-ink-muted tabular-nums">
                                {product.modules.length} modules
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveProduct(product)}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <span>Inspect Modules</span>
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </button>
                            </div>
                          </div>
                        </TiltGlassCard>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* 4. INTERACTIVE ERP ARCHITECTURE & ECOSYSTEM */}
          <ErpWorkbench onRequestModuleDemo={(label) => scrollToContact(label)} />

          {/* 5. MEASURABLE IMPACT BENCHMARKS */}
          <section aria-labelledby="impact-heading" className="relative py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                  Why Choose Orange Solutions
                </p>
                <h2
                  id="impact-heading"
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink leading-[1.15]"
                >
                  Measurable operational gains from day one.
                </h2>
                <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                  Reported improvement ranges published by Orange Solutions Ltd. for organizations
                  replacing fragmented spreadsheets with centralized ZAB automation.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {IMPACT_BENCHMARKS.map((item, idx) => (
                  <Reveal key={item.metric} delay={idx * 45}>
                    <TiltGlassCard maxTilt={5} className="rounded-2xl p-5 h-full">
                      <div className="flex flex-col justify-between space-y-4 h-full">
                        <div>
                          <p className="font-mono text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent tabular-nums tracking-tight">
                            {item.range}
                          </p>
                          <h3 className="mt-1.5 text-sm font-display font-semibold text-ink">
                            {item.metric}
                          </h3>
                          <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
                        </div>
                        <AnimatedBar percent={item.maxPct} delay={idx * 55} />
                      </div>
                    </TiltGlassCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 6. SERVICES BENTO GRID */}
          <section
            id="services"
            aria-labelledby="services-heading"
            className="relative py-20 sm:py-28 border-t border-line-subtle"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                  Engineering &amp; IT Services
                </p>
                <h2
                  id="services-heading"
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink leading-[1.15]"
                >
                  Full-cycle software engineering beyond ERP licensing.
                </h2>
                <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                  Select any practice area below to inspect deliverables and integration scope.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((service) => {
                  const isExpanded = expandedService === service.number;
                  return (
                    <div
                      key={service.number}
                      className={`glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                        service.spanWide ? 'lg:col-span-2' : ''
                      } ${isExpanded ? 'border-orange-500/45 shadow-[0_24px_56px_-24px_rgba(249,115,22,0.22)]' : ''}`}
                    >
                      <div>
                        <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                          {service.number}
                        </span>
                        <h3 className="mt-3 text-xl font-display font-bold text-ink tracking-tight leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                          {service.summary}
                        </p>

                        <div className="accordion-panel" data-open={isExpanded}>
                          <div className="accordion-inner">
                            <ul className="mt-5 pt-5 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-sm text-ink-soft"
                                >
                                  <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedService(isExpanded ? '' : service.number)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Deliverables' : 'View Deliverables'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isExpanded ? 'rotate-180 text-accent' : ''
                            }`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            scrollToContact(
                              'Custom IT / AI / IoT Project',
                              'Not sure yet',
                              `Inquiry regarding: ${service.title}`
                            )
                          }
                          className="text-xs font-medium text-ink-muted hover:text-accent transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Discuss Scope
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7. INTERACTIVE INDUSTRIES & PROOF OF ADOPTION */}
          <section
            id="industries"
            aria-labelledby="industries-heading"
            className="relative py-20 sm:py-28 border-t border-line-subtle"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                  Industrial Footprints
                </p>
                <h2
                  id="industries-heading"
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink leading-[1.15]"
                >
                  Tailored deployments across twelve industries.
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div
                  role="tablist"
                  aria-label="Industries served"
                  className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0"
                >
                  {INDUSTRIES.map((industry) => {
                    const active = industry.id === activeIndustryId;
                    return (
                      <button
                        key={industry.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveIndustryId(industry.id)}
                        className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-between gap-4 ${
                          active
                            ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-[0_8px_24px_-8px_rgba(249,115,22,0.65)]'
                            : 'text-ink-soft hover:bg-soft-hover hover:text-ink'
                        }`}
                      >
                        <span>{industry.name}</span>
                        <ArrowRight
                          className={`w-4 h-4 hidden lg:block transition-opacity ${
                            active ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div
                  key={currentIndustry.id}
                  className="lg:col-span-8 glass-panel rounded-2xl p-6 sm:p-10 space-y-8 animate-panel-enter"
                >
                  <div>
                    <p className="text-xs font-semibold text-accent tracking-wide">
                      {currentIndustry.name}
                    </p>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-ink leading-snug tracking-tight">
                      {currentIndustry.headline}
                    </h3>
                    <p className="mt-3 text-[15px] text-ink-soft leading-relaxed max-w-2xl">
                      {currentIndustry.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-line">
                    <div>
                      <p className="text-xs font-semibold text-ink-muted mb-2">Key Controls</p>
                      <ul className="space-y-1.5 text-sm text-ink">
                        {currentIndustry.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-ink-muted mb-2">Recommended Stack</p>
                      <p className="text-sm font-semibold text-accent leading-relaxed">
                        {currentIndustry.recommended.join(' · ')}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-ink-muted mb-2">Reference Clients</p>
                      <ul className="space-y-1.5 text-sm text-ink-soft">
                        {currentIndustry.clients.map((client) => (
                          <li key={client}>{client}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <MagneticButton
                    type="button"
                    onClick={() =>
                      scrollToContact(
                        currentIndustry.recommended[0],
                        'Cloud',
                        `Industry inquiry for ${currentIndustry.name}.`
                      )
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer whitespace-nowrap btn-sheen"
                  >
                    <span>Request {currentIndustry.name} Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>

              {/* Domain Photography Strip */}
              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    src: MEDIA_ASSETS.manufacturing,
                    alt: 'Automated manufacturing and textile facility supported by ZAB ERP',
                    title: 'Manufacturing & Textiles',
                    tag: 'ZAB ERP · MRP',
                  },
                  {
                    src: MEDIA_ASSETS.retailPos,
                    alt: 'Modern retail store and dining terminal powered by ZAB Retail and ZAB POS',
                    title: 'Retail & Restaurants',
                    tag: 'ZAB Retail · POS',
                  },
                  {
                    src: MEDIA_ASSETS.healthcareLab,
                    alt: 'Pharmaceutical lab and healthcare suite powered by ZAB Medisuit and LIMS',
                    title: 'Pharma & Healthcare',
                    tag: 'Medisuit · LIMS',
                  },
                ].map((fig) => (
                  <figure key={fig.title} className="glass-card overflow-hidden rounded-2xl group">
                    <div className="aspect-[4/3] overflow-hidden">
                      <SafeImage
                        src={fig.src}
                        alt={fig.alt}
                        fallbackLabel={fig.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-4 flex items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">{fig.title}</span>
                      <span>{fig.tag}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Real 23-Client Logo Marquee */}
              <div className="mt-14 pt-10 border-t border-line space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-accent tracking-wide mb-1">
                      Client Portfolio
                    </p>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-ink">
                      Trusted by 850+ organizations across Bangladesh.
                    </h3>
                  </div>
                  <p className="text-xs text-ink-muted">Hover any row to pause</p>
                </div>

                <ClientMarquee logos={CLIENT_LOGOS} />

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-3 pt-4 border-t border-line-subtle">
                  {NOTABLE_CLIENTS.map((client) => (
                    <p
                      key={client}
                      className="text-xs sm:text-sm font-medium text-ink-muted leading-snug"
                    >
                      {client}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 8. INTERACTIVE SOLUTION & ROLLOUT ESTIMATOR */}
          <SolutionEstimator
            onApplyRecommendation={(product, deployment, note) => {
              scrollToContact(product, deployment, note);
              showToast(`Pre-filled proposal request for ${product}.`);
            }}
          />

          {/* 9. COMPANY IDENTITY, LEADERSHIP, TEAM & ACCREDITATIONS */}
          <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
              {/* Mission, Vision, Values */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-xs font-semibold text-accent tracking-wide">
                    About Orange Solutions Ltd.
                  </p>
                  <h2
                    id="about-heading"
                    className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink leading-[1.15]"
                  >
                    Built on trust, engineered for mission-critical operations.
                  </h2>
                  <p className="text-[15px] text-ink-soft leading-relaxed">
                    {COMPANY_INFO.parentInitiative}, uniting 18+ years of ZAB ERP heritage to serve
                    850+ businesses. Driven by our core values:{' '}
                    <strong className="text-ink">{COMPANY_INFO.values.join(' · ')}</strong>.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                    <div className="glass-card rounded-2xl p-5">
                      <h3 className="text-xs font-semibold text-accent mb-2">Our Mission</h3>
                      <p className="text-xs text-ink-soft leading-relaxed">{COMPANY_INFO.mission}</p>
                    </div>
                    <div className="glass-card rounded-2xl p-5">
                      <h3 className="text-xs font-semibold text-accent mb-2">Our Vision</h3>
                      <p className="text-xs text-ink-soft leading-relaxed">{COMPANY_INFO.vision}</p>
                    </div>
                  </div>
                </div>

                {/* 3D Tilt Accreditations */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TiltGlassCard className="rounded-2xl p-5">
                    <ShieldCheck className="w-5 h-5 text-accent mb-3" />
                    <h3 className="font-display font-semibold text-ink">ISO 9001:2015</h3>
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                      Certified Quality Management System across software delivery and support.
                    </p>
                  </TiltGlassCard>
                  <TiltGlassCard className="rounded-2xl p-5">
                    <ShieldCheck className="w-5 h-5 text-accent mb-3" />
                    <h3 className="font-display font-semibold text-ink">ISO 27001</h3>
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                      Information Security Management System protecting enterprise records.
                    </p>
                  </TiltGlassCard>
                  <TiltGlassCard className="rounded-2xl p-5">
                    <p className="font-mono text-xs text-accent tabular-nums">
                      {COMPANY_INFO.dunsNumber}
                    </p>
                    <h3 className="mt-1.5 font-display font-semibold text-ink">
                      D&amp;B D-U-N-S® Registered
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      Internationally verified corporate identity number.
                    </p>
                  </TiltGlassCard>
                  <TiltGlassCard className="rounded-2xl p-5">
                    <p className="font-mono text-xs text-accent tabular-nums">
                      {COMPANY_INFO.basisId}
                    </p>
                    <h3 className="mt-1.5 font-display font-semibold text-ink">
                      BASIS &amp; DSE/CSE Enlisted
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      General Member of BASIS and approved brokerage software vendor.
                    </p>
                  </TiltGlassCard>
                </div>
              </div>

              {/* Leadership & Engineering Team */}
              <div className="pt-12 border-t border-line space-y-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 text-accent text-xs font-semibold">
                      <Users className="w-4 h-4" />
                      <span>Executive Leadership</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
                      70+ specialists led by enterprise software veterans.
                    </h3>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed max-w-md">
                    Software architects, QA engineers, mobile developers, e-Governance consultants,
                    and ERP implementation leads dedicated to post-go-live success.
                  </p>
                </div>

                {/* Spacious Executive Cards for MD & CEO */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {LEADERSHIP.map((leader) => (
                    <TiltGlassCard
                      key={leader.name}
                      maxTilt={3}
                      className="rounded-3xl p-6 sm:p-8 h-full"
                    >
                      <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6 h-full">
                        <SafeImage
                          src={leader.photo}
                          alt={leader.name}
                          fallbackLabel={leader.name}
                          className="w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 rounded-2xl object-cover object-top bg-white shrink-0 border border-line shadow-sm"
                        />
                        <div className="min-w-0 flex flex-col justify-center">
                          <p className="text-sm font-semibold text-accent">
                            {leader.role}
                          </p>
                          <h4 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight leading-tight">
                            {leader.name}
                          </h4>
                          <p className="mt-3 text-sm sm:text-[15px] text-ink-soft leading-relaxed">
                            {leader.bio}
                          </p>
                        </div>
                      </div>
                    </TiltGlassCard>
                  ))}
                </div>

                {/* Complete Team & Developers Portrait Showcase (All 35) */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <Code2 className="w-4 h-4 text-accent" />
                        <span>
                          Complete Engineering &amp; Product Team ({filteredTeam.length} of{' '}
                          {FULL_TEAM_MEMBERS.length})
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        Click any team member to view their full profile and expertise.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'team' })}
                      className="text-xs font-semibold text-accent hover:text-accent-strong whitespace-nowrap cursor-pointer self-start lg:self-auto"
                    >
                      Open searchable directory ({FULL_TEAM_MEMBERS.length}) →
                    </button>
                  </div>

                  <div className="pb-4 border-b border-line overflow-x-auto">
                    <MorphingTabs
                      tabs={TEAM_GROUP_TABS}
                      activeId={teamGroup}
                      onChange={setTeamGroup}
                      ariaLabel="Filter team members by department"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                    {filteredTeam.map((member) => (
                      <button
                        key={member.name}
                        type="button"
                        onClick={() => setActiveModal({ type: 'team', member: member.name })}
                        className="group text-left rounded-2xl p-2.5 bg-soft hover:bg-soft-hover border border-line-subtle hover:border-orange-500/45 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer"
                      >
                        <div className="aspect-square rounded-xl overflow-hidden border border-line bg-white/80 mb-3">
                          <SafeImage
                            src={member.photo}
                            alt={member.name}
                            fallbackLabel={member.name}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          />
                        </div>
                        <p className="text-xs sm:text-[13px] font-semibold text-ink leading-snug truncate group-hover:text-accent transition-colors">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-ink-muted truncate mt-0.5">{member.role}</p>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-line text-xs">
                    {ENGINEERING_DISCIPLINES.map((team) => (
                      <div key={team.label}>
                        <p className="font-semibold text-ink">{team.label}</p>
                        <p className="mt-1 text-ink-muted leading-relaxed">{team.examples}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 10. NEWS, EVENTS & ENGINEERING BLOG */}
          <section
            aria-labelledby="insights-heading"
            className="relative py-20 sm:py-24 border-t border-line-subtle"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                    Insights, Case Studies &amp; News
                  </p>
                  <h2
                    id="insights-heading"
                    className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink"
                  >
                    Latest from Orange Solutions.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal({ type: 'article', index: 0 })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong whitespace-nowrap cursor-pointer"
                >
                  <span>Open Article Reader</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* 3 Real Blog Posts Opening Standalone In-App Reader */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BLOG_POSTS.map((post, idx) => (
                  <Reveal key={post.title} delay={idx * 65}>
                    <TiltGlassCard maxTilt={4} className="h-full rounded-2xl">
                      <article className="h-full flex flex-col justify-between">
                        <div>
                          <div className="aspect-[16/9] overflow-hidden bg-soft border-b border-line-subtle">
                            <SafeImage
                              src={post.image}
                              alt={post.title}
                              fallbackLabel="Orange Solutions Blog"
                              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                            />
                          </div>
                          <div className="p-6 pb-0">
                            <div className="flex items-center gap-2 text-xs text-ink-muted mb-3">
                              <span>{post.date}</span>
                              <span aria-hidden="true">·</span>
                              <span>By {post.author}</span>
                              <span aria-hidden="true">·</span>
                              <span>{post.readTime}</span>
                            </div>
                            <h3 className="text-lg font-display font-bold text-ink leading-snug">
                              {post.title}
                            </h3>
                            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                        <div className="p-6 pt-5">
                          <button
                            type="button"
                            onClick={() => setActiveModal({ type: 'article', index: idx })}
                            className="w-full pt-4 border-t border-line flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong cursor-pointer"
                          >
                            <span>Read Article</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    </TiltGlassCard>
                  </Reveal>
                ))}
              </div>

              {/* Real News & Events Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {NEWS_AND_EVENTS.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 75}>
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'news', index: idx })}
                      className="group glass-card w-full h-full text-left rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 cursor-pointer"
                    >
                      <div className="sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden bg-soft">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          fallbackLabel={item.category}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5 flex-1 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-accent mb-1.5">
                            {item.category}
                          </p>
                          <h3 className="font-display font-bold text-base text-ink group-hover:text-accent transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-ink-subtle group-hover:text-accent shrink-0 mt-1 transition-colors" />
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 11. DUAL-THEME GLASS FAQ ACCORDION */}
          <section
            aria-labelledby="faq-heading"
            className="relative py-20 sm:py-24 border-t border-line-subtle"
          >
            <div className="max-w-4xl mx-auto px-5 sm:px-8">
              <div className="mb-10">
                <p className="text-xs font-semibold text-accent tracking-wide mb-2">
                  Frequently Asked Questions
                </p>
                <h2
                  id="faq-heading"
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-ink"
                >
                  Answers on ERP cost, compliance, and deployment.
                </h2>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className={`glass-card rounded-2xl px-6 transition-colors ${
                        isOpen ? 'border-orange-500/40' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="text-base sm:text-lg font-display font-semibold text-ink group-hover:text-accent transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-ink-muted shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      <div className="accordion-panel" data-open={isOpen}>
                        <div className="accordion-inner">
                          <div className="pb-6 pr-8 text-[15px] text-ink-soft leading-relaxed">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 12. CONTACT & DEMO BOOKING */}
          <ContactSection
            preselectedProduct={leadProduct}
            preselectedDeployment={leadDeployment}
            preselectedMessage={leadMessage}
            onNotify={showToast}
          />
        </main>

        {/* DUAL-THEME GLASS FOOTER */}
        <footer className="relative border-t border-line footer-glass backdrop-blur-xl text-ink-soft">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line">
              <div className="md:col-span-4 space-y-4">
                <a
                  href="#top"
                  className="inline-flex items-center bg-white/95 rounded-lg px-3 py-2 border border-line shadow-xs"
                  aria-label={`${COMPANY_INFO.name} Home`}
                >
                  <img
                    src={ORIGINAL_ASSETS.logo}
                    alt="Orange Solutions Ltd."
                    className="h-8 w-auto object-contain"
                  />
                </a>
                <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
                  {COMPANY_INFO.parentInitiative}. ISO 9001:2015 and ISO 27001 certified software
                  provider delivering ZAB ERP across Bangladesh and worldwide.
                </p>
                <div className="flex items-center gap-4 text-xs font-medium text-ink-muted pt-1">
                  <a
                    href={COMPANY_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={COMPANY_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={COMPANY_INFO.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    YouTube
                  </a>
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <h3 className="text-xs font-semibold text-ink tracking-wide">Products</h3>
                <ul className="space-y-2 text-sm text-ink-muted">
                  <li>
                    <a href="#products" className="hover:text-accent transition-colors">
                      ZAB ERP &amp; Lite
                    </a>
                  </li>
                  <li>
                    <a href="#products" className="hover:text-accent transition-colors">
                      ZAB VAT (NBR)
                    </a>
                  </li>
                  <li>
                    <a href="#products" className="hover:text-accent transition-colors">
                      ZAB Brokerage
                    </a>
                  </li>
                  <li>
                    <a href="#products" className="hover:text-accent transition-colors">
                      ZAB Retail &amp; POS
                    </a>
                  </li>
                  <li>
                    <a href="#products" className="hover:text-accent transition-colors">
                      ZAB BMS
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h3 className="text-xs font-semibold text-ink tracking-wide">Governance</h3>
                <ul className="space-y-2 text-sm text-ink-muted">
                  <li>
                    <a
                      href={COMPANY_INFO.policies.qms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      QMS Policy PDF (ISO 9001:2015)
                    </a>
                  </li>
                  <li>
                    <a
                      href={COMPANY_INFO.policies.isms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      ISMS Policy PDF (ISO 27001)
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'privacy' })}
                      className="hover:text-accent transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'career' })}
                      className="hover:text-accent transition-colors cursor-pointer"
                    >
                      Careers at OSL
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h3 className="text-xs font-semibold text-ink tracking-wide">Dhaka Office</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Neptune Heights (5th Floor), Plot #2, Road #11, Block C, Section-6, Mirpur,
                  Dhaka-1216
                </p>
                <p className="font-mono text-sm text-ink tabular-nums">
                  {COMPANY_INFO.primaryPhone}
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.primaryEmail}`}
                  className="block text-sm text-accent hover:text-accent-strong transition-colors"
                >
                  {COMPANY_INFO.primaryEmail}
                </a>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
              <p>© {new Date().getFullYear()} Orange Solutions Ltd. All rights reserved.</p>
              <p>
                D&amp;B D-U-N-S® {COMPANY_INFO.dunsNumber} · BASIS {COMPANY_INFO.basisId}
              </p>
            </div>
          </div>
        </footer>
      </div>

      <ProductDrawer
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestDemo={(productName) => scrollToContact(productName)}
      />

      <StandaloneModals
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onRequestDemo={(productName) => scrollToContact(productName)}
      />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onClose={() => setPaletteOpen(false)}
        onSelectProduct={(product) => setActiveProduct(product)}
        onSelectIndustry={(industryId) => setActiveIndustryId(industryId)}
        onOpenModal={(modal) => setActiveModal(modal)}
        onJumpTo={(sectionId, demoProduct) => {
          if (demoProduct) {
            scrollToContact(demoProduct);
            return;
          }
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <QuickDock
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 glass-panel text-ink text-sm font-medium px-5 py-3 rounded-full shadow-2xl border border-orange-500/40 animate-fade-in whitespace-nowrap"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
