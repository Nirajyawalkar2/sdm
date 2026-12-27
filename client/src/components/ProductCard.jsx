import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { MotionButton, TiltCard3D } from './MotionPrimitives';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const discountPct =
    product.original_price && product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : null;

  return (
    <TiltCard3D delay={index * 0.05} maxTilt={10} scale={1.03}>
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md shadow-sm hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">
      <Link to={`/product/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="card-scanline" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-lg bg-slate-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 border border-cyan-500/30">
              {product.badge}
            </span>
          )}
          {discountPct && (
            <span className="rounded-lg bg-rose-500 px-2 py-1 text-[10px] font-mono font-bold text-white">
              -{discountPct}%
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
          <span className="font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-semibold">
            {product.category_name || 'Pro Gear'}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-amber-500">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating?.toFixed(1) || '4.8'}
          </span>
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {formatINR(product.price)}
            </span>
            {product.original_price && (
              <span className="ml-2 text-xs text-slate-400 line-through">
                {formatINR(product.original_price)}
              </span>
            )}
          </div>

          <MotionButton
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              added
                ? 'bg-emerald-500 text-white'
                : product.stock <= 0
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-cyan-600 dark:hover:bg-cyan-400'
            }`}
          >
            {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            {product.stock <= 0 ? 'Out' : added ? 'Added' : 'Add'}
          </MotionButton>
        </div>
      </div>
    </div>
    </TiltCard3D>
  );
}
