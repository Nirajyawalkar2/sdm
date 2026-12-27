import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Copy, Check, Tag } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import { formatINR } from '../utils/currency';
import { MotionButton, TiltCard3D } from '../components/MotionPrimitives';

export default function DealsPage() {
  const [discounts, setDiscounts] = useState([]);
  const [products, setProducts] = useState([]);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    fetch('/api/discounts')
      .then((r) => r.json())
      .then((d) => setDiscounts(Array.isArray(d) ? d.filter((x) => x.active) : []))
      .catch(() => {});
    fetch('/api/products')
      .then((r) => r.json())
      .then((p) =>
        setProducts(Array.isArray(p) ? p.filter((x) => x.original_price && x.original_price > x.price) : [])
      )
      .catch(() => {});
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SeoHead
        title="Pro Deals & Active Promo Codes — ny Gaming"
        description="Unlock exclusive discounts on ny 8KHz gaming mice, Hall-Effect keyboards, and OLED monitors. Copy active promo codes for instant checkout savings."
      />

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-rose-500 mb-2">
          <Flame className="w-4 h-4" /> Limited Time Esports Drops
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Pro Deals & Coupon Vault
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Copy any active coupon below and apply it in your Cart for instant global savings.
        </p>
      </div>

      {/* Active Discount Codes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
        {discounts.map((d, idx) => (
          <TiltCard3D key={d.id} delay={idx * 0.06} maxTilt={10} scale={1.03}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-white/95 to-cyan-50/60 dark:from-slate-900/90 dark:to-slate-950/90 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                  <Tag className="w-3.5 h-3.5" />
                  {d.discount_type === 'percent' ? `${d.value}% OFF` : `${formatINR(d.value)} OFF`}
                </span>
                {d.min_order > 0 && (
                  <span className="text-[11px] font-mono text-slate-500">Min {formatINR(d.min_order)}</span>
                )}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{d.description}</p>
              <MotionButton
                onClick={() => copyCode(d.code)}
                className="w-full flex items-center justify-between rounded-xl border border-dashed border-cyan-500/60 bg-white dark:bg-slate-950 px-4 py-2.5 font-mono text-sm font-bold text-slate-900 dark:text-white hover:bg-cyan-50 dark:hover:bg-cyan-950/40 transition-colors cursor-pointer"
              >
                <span>{d.code}</span>
                {copiedCode === d.code ? (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-500">
                    <Check className="w-3.5 h-3.5" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-cyan-600 dark:text-cyan-400">
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </span>
                )}
              </MotionButton>
            </div>
          </TiltCard3D>
        ))}
      </div>

      {/* Discounted Gear */}
      <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Markdown Flagship Hardware
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
