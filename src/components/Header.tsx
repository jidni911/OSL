import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, ORIGINAL_ASSETS } from '../data/siteData';
import { MagneticButton } from './InteractiveFX';

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  onBookDemo: () => void;
}

export function Header({ onBookDemo }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 z-40 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'top-3 px-4 sm:px-6' : 'top-0 px-0'
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden backdrop-blur-2xl transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'max-w-6xl rounded-2xl md:rounded-full header-scrolled'
            : 'max-w-full rounded-none header-top'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled ? 'max-w-6xl px-4 sm:px-6 h-14' : 'max-w-7xl px-5 sm:px-8 h-16'
          }`}
        >
          {/* Zone 1: Official Brand Logo */}
          <a
            href="#top"
            className="inline-flex items-center shrink-0 whitespace-nowrap bg-white/95 rounded-lg px-2.5 py-1 shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:scale-[1.03]"
            aria-label={`${COMPANY_INFO.name} Home`}
          >
            <img
              src={ORIGINAL_ASSETS.logo}
              alt="Orange Solutions Ltd."
              className={`w-auto object-contain transition-all duration-400 ${
                scrolled ? 'h-6 sm:h-7' : 'h-7 sm:h-8'
              }`}
            />
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-soft"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeSection === link.href}
                className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  activeSection === link.href ? 'text-ink font-semibold' : 'hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 magnetic primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <MagneticButton
              type="button"
              strength={0.22}
              onClick={onBookDemo}
              className={`hidden md:inline-flex items-center justify-center font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer btn-sheen ${
                scrolled ? 'px-4 py-2 text-xs rounded-full' : 'px-5 py-2.5 text-sm rounded-lg'
              }`}
            >
              Book a Demo
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink hover:bg-soft-hover transition-colors cursor-pointer"
            >
              <span
                className={`transition-transform duration-300 ${
                  mobileOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </span>
            </button>
          </div>
        </div>

        {/* Orange Scroll Progress Rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-line-subtle pointer-events-none"
        >
          <div
            className="h-full w-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 origin-left"
            style={{
              transform: `scaleX(${progress})`,
              transition: 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>

        {/* Mobile Drawer */}
        <div className="md:hidden accordion-panel" data-open={mobileOpen}>
          <div className="accordion-inner">
            <nav
              aria-label="Mobile navigation"
              className="px-5 py-5 flex flex-col gap-1 border-t border-line drawer-surface backdrop-blur-2xl"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-ink border-b border-line-subtle hover:text-accent hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookDemo();
                }}
                className="mt-4 w-full py-3 px-5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 rounded-lg transition-colors cursor-pointer btn-sheen"
              >
                Book a Demo
              </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
