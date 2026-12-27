import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import type { ProductItem } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { MagneticButton } from './InteractiveFX';

interface ProductDrawerProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestDemo: (productName: string) => void;
}

export function ProductDrawer({ product, onClose, onRequestDemo }: ProductDrawerProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-xl bg-[#0D0D10]/92 backdrop-blur-2xl border-l border-white/12 text-zinc-100 h-full overflow-y-auto shadow-[0_0_80px_rgba(0,0,0,0.8)] flex flex-col animate-drawer-in">
        <div className="sticky top-0 z-10 bg-[#0D0D10]/85 backdrop-blur-xl border-b border-white/10 px-6 sm:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
            <span>{product.categoryLabel}</span>
            {product.compliance ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-orange-400 font-semibold">{product.compliance}</span>
              </>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 -mr-2 inline-flex items-center justify-center rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 px-6 sm:px-8 py-8 space-y-8">
          <div>
            <h2
              id="drawer-product-title"
              className="text-3xl font-display font-bold tracking-tight text-white"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg text-orange-400 font-medium leading-snug">
              {product.tagline}
            </p>
            <p className="mt-4 text-[15px] text-zinc-300 leading-relaxed">
              {product.summary}
            </p>
          </div>

          {product.image ? (
            <div className="overflow-hidden rounded-2xl border border-white/12 aspect-[4/3]">
              <SafeImage
                src={product.image}
                alt={`${product.name} operational environment`}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-white/10">
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 mb-2">Deployment Options</h3>
              <p className="text-sm font-medium text-white">
                {product.deployment.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 mb-2">Designed For</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{product.idealFor}</p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-display font-semibold text-white mb-4">
              Included Functional Modules
            </h3>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {product.modules.map((mod, idx) => (
                <li
                  key={mod}
                  style={{ animationDelay: `${80 + idx * 35}ms` }}
                  className="py-3 flex items-start gap-3 text-sm text-zinc-200 animate-card-pop"
                >
                  <Check className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sticky bottom-0 bg-[#0D0D10]/90 backdrop-blur-xl border-t border-white/10 px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <MagneticButton
            type="button"
            onClick={() => onRequestDemo(product.name)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer btn-sheen"
          >
            <span>Request {product.name} Demo</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-zinc-200 border border-white/15 hover:bg-white/10 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}
