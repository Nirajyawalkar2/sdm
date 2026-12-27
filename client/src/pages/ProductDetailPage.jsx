import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ShieldCheck, Truck, ArrowLeft, Check } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { MotionButton } from '../components/MotionPrimitives';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setProduct)
      .catch(() => setProduct(null));
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <p className="text-slate-500">Loading hardware specs...</p>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead
        title={`${product.name} — Buy at ny Gaming`}
        description={product.description}
        keywords={`${product.name}, ${product.category_name}, ny gaming, esports hardware`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          image: product.image_url,
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: product.price,
            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
          }
        }}
      />

      <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-cyan-500 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <img src={product.image_url} alt={product.name} className="w-full aspect-[4/3] object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                {product.category_name || 'Esports Gear'}
              </span>
              {product.badge && (
                <span className="rounded-lg bg-slate-900 dark:bg-slate-800 px-2.5 py-1 text-xs font-mono font-bold text-white">
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {product.name}
            </h1>
            <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" /> {product.rating?.toFixed(1) || '4.8'}
              </span>
              <span>({product.reviews_count || 120} verified reviews)</span>
              <span className={product.stock > 0 ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-rose-500'}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {formatINR(product.price)}
            </span>
            {product.original_price && (
              <span className="text-lg text-slate-400 line-through">
                {formatINR(product.original_price)}
              </span>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{product.description}</p>

          {/* Technical Specs */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Hardware Specifications
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="flex flex-col rounded-xl bg-slate-50 dark:bg-slate-950 p-2.5">
                    <dt className="text-[11px] font-mono uppercase text-slate-400">{k}</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Add to Cart */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3.5 py-2.5 font-bold cursor-pointer">-</button>
              <span className="px-3 font-mono text-sm font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3.5 py-2.5 font-bold cursor-pointer">+</button>
            </div>

            <MotionButton
              onClick={handleAdd}
              disabled={product.stock <= 0}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all cursor-pointer ${
                added
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-cyan-500 to-violet-600 shadow-lg shadow-cyan-500/20'
              }`}
            >
              {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              {added ? 'Added to Cart!' : 'Add to Cart'}
            </MotionButton>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-cyan-500" /> Free Global Express Over ₹12,000</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-violet-500" /> 2-Year ny Replacement Warranty</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
