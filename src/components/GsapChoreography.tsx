import { useEffect, useRef } from 'react';
import { ensureGsap } from '../utils/gsapSetup';

/**
 * Global GSAP choreography layer:
 * - Top orange ScrollTrigger progress hairline (GPU scaleX only)
 * - ScrollTrigger.batch staggered reveals for `.gsap-stagger-grid` children
 * - Crisp masked wipe reveals for `[data-gsap="heading"]` elements
 * - Scroll-velocity skew impulse on `.kinetic-ribbon` ribbons (snaps back smoothly)
 * Respects `prefers-reduced-motion` automatically via gsap.matchMedia().
 */
export function GsapChoreography() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Razor-thin top scroll progress beam
      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        });
      }

      // 2. Masked upward reveal on editorial headings
      const headings = gsap.utils.toArray<HTMLElement>('[data-gsap="heading"]');
      headings.forEach((el) => {
        gsap.fromTo(
          el,
          {
            autoAlpha: 0,
            y: 28,
            clipPath: 'inset(0% 0% 18% 0%)',
          },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: 'power4.out',
            clearProps: 'clipPath,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 3. Staggered batch reveals inside marked grids
      const grids = gsap.utils.toArray<HTMLElement>('.gsap-stagger-grid');
      grids.forEach((grid) => {
        const items = Array.from(grid.children) as HTMLElement[];
        if (items.length === 0) return;

        gsap.set(items, { autoAlpha: 0, y: 26, scale: 0.975 });
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              ease: 'power3.out',
              stagger: { amount: 0.28, from: 'start' },
              clearProps: 'transform',
              overwrite: 'auto',
            });
          },
        });
      });

      // 4. Subtle scroll-velocity skew impulse on kinetic ticker ribbons
      const ribbons = gsap.utils.toArray<HTMLElement>('.kinetic-ribbon');
      if (ribbons.length > 0) {
        const skewSetters = ribbons.map((el) =>
          gsap.quickTo(el, 'skewX', { duration: 0.45, ease: 'power3.out' })
        );
        const clampSkew = gsap.utils.clamp(-3.5, 3.5);
        let resetTimer = 0;

        const velTrigger = ScrollTrigger.create({
          onUpdate: (self) => {
            const skew = clampSkew(self.getVelocity() / -600);
            skewSetters.forEach((set) => set(skew));
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              skewSetters.forEach((set) => set(0));
            }, 90);
          },
        });

        return () => {
          window.clearTimeout(resetTimer);
          velTrigger.kill();
        };
      }
    });

    // Ensure reduced-motion visitors always see everything cleanly
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-gsap="heading"], .gsap-stagger-grid > *', {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        clipPath: 'none',
      });
    });

    // Recalculate trigger positions after initial fonts/images settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2.5px] overflow-hidden"
    >
      <div
        ref={progressRef}
        className="h-full w-full bg-gradient-to-r from-orange-600 via-amber-400 to-orange-500 origin-left"
        style={{ transform: 'scaleX(0)', willChange: 'transform' }}
      />
    </div>
  );
}
