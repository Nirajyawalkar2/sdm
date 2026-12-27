import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Tag, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/currency';
import { MotionButton } from '../components/MotionPrimitives';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, subtotal } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [promoError, setPromoError] = useState('');

  const [shipping, setShipping] = useState({
    customer_name: user?.name || '',
    customer_email: user?.email || '',
    customer_contact: user?.contact_no || '',
    shipping_address: user?.address || ''
  });
  const [orderError, setOrderError] = useState('');
  const [placing, setPlacing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  const applyPromo = async () => {
    setPromoError('');
    if (!promoCode.trim()) return;
    try {
      const res = await fetch('/api/discounts/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode.trim(), subtotal })
      });
      const data = await res.json();
      if (!res.ok) {
        setAppliedDiscount(null);
        setPromoError(data.error || 'Invalid code');
        return;
      }
      setAppliedDiscount(data);
    } catch {
      setPromoError('Could not validate code');
    }
  };

  const discountAmount = appliedDiscount ? appliedDiscount.discount_amount : 0;
  const total = Math.max(0, subtotal - discountAmount);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setOrderError('');
    const digits = shipping.customer_contact.replace(/\D/g, '');
    if (digits.length === 0 || digits.length > 10) {
      setOrderError('Contact number must be numeric and max 10 digits.');
      return;
    }

    setPlacing(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
          ...shipping,
          customer_contact: digits,
          discount_code: appliedDiscount?.discount?.code || null
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error || 'Failed to place order');
        setPlacing(false);
        return;
      }
      setOrderSuccess(data);
      clearCart();
    } catch {
      setOrderError('Network error placing order');
    } finally {
      setPlacing(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-3xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-8 shadow-xl"
        >
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Order #{orderSuccess.id} Confirmed!
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Total Charged: <strong className="text-slate-900 dark:text-white">{formatINR(orderSuccess.total)}</strong>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {user && (
              <button
                onClick={() => navigate('/orders')}
                className="rounded-xl bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-900 cursor-pointer"
              >
                View My Orders
              </button>
            )}
            <Link
              to="/shop"
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead title="Shopping Cart & Checkout — ny Gaming" description="Review your ny gaming gear cart and apply promo codes." />

      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-8">
        Your Gear Cart
      </h1>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center">
          <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Your cart is empty</h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">Explore our 8000Hz mice, Hall-Effect keyboards, and OLED monitors.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Gear <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-7 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-20 w-24 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 shrink-0"
                  />
                  <div>
                    <Link to={`/product/${item.slug}`} className="font-display font-bold text-slate-900 dark:text-white hover:text-cyan-500">
                      {item.name}
                    </Link>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">{formatINR(item.price)} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 font-bold cursor-pointer">-</button>
                    <span className="px-2.5 font-mono text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 font-bold cursor-pointer">+</button>
                  </div>
                  <span className="font-display font-bold w-24 text-right">
                    {formatINR(item.price * item.quantity)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Panel */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
                Promo / Discount Code
              </h2>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="GLOBAL10 or NYPRO20"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-2 text-sm font-mono uppercase focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <MotionButton
                  onClick={applyPromo}
                  className="rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-slate-900 cursor-pointer"
                >
                  Apply
                </MotionButton>
              </div>
              {promoError && <p className="mt-1.5 text-xs text-rose-500">{promoError}</p>}
              {appliedDiscount && (
                <p className="mt-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  Applied {appliedDiscount.discount.code}: -{formatINR(discountAmount)}
                </p>
              )}
            </div>

            <div className="border-t border-b border-slate-200 dark:border-slate-800 py-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Discount</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Global Shipping</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">FREE</span>
              </div>
              <div className="flex justify-between font-display text-lg font-bold text-slate-900 dark:text-white pt-2">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-3">
              <h3 className="font-display text-base font-bold">Shipping Details</h3>
              {orderError && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 p-3 text-xs text-rose-600 dark:text-rose-400">
                  {orderError}
                </div>
              )}
              <input
                type="text"
                required
                placeholder="Full Name"
                value={shipping.customer_name}
                onChange={(e) => setShipping({ ...shipping, customer_name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={shipping.customer_email}
                onChange={(e) => setShipping({ ...shipping, customer_email: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="Contact No (Max 10 digits)"
                value={shipping.customer_contact}
                onChange={(e) =>
                  setShipping({ ...shipping, customer_contact: e.target.value.replace(/\D/g, '').slice(0, 10) })
                }
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono focus:border-cyan-500 focus:outline-none"
              />
              <textarea
                required
                rows={2}
                placeholder="Full Global Shipping Address"
                value={shipping.shipping_address}
                onChange={(e) => setShipping({ ...shipping, shipping_address: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
              />
              <MotionButton
                type="submit"
                disabled={placing}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                {placing ? 'Placing Order...' : `Place Order (${formatINR(total)})`}
              </MotionButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
