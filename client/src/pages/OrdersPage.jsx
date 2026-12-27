import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/currency';
import { TiltCard3D } from '../components/MotionPrimitives';

export default function OrdersPage() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    fetch('/api/orders/my', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token]);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-slate-600 dark:text-slate-400 mb-4">Please sign in to view your orders.</p>
        <Link to="/auth" className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead title="My Orders — ny Gaming" description="Track your ny Gaming gear orders and shipments." />

      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-8">
        My Orders
      </h1>

      {loading ? (
        <p className="text-slate-500">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <Package className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="font-display font-bold text-lg">No orders placed yet</p>
          <Link to="/shop" className="inline-block mt-4 text-sm font-semibold text-cyan-500 hover:underline">
            Browse Pro Gear →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, idx) => (
            <TiltCard3D key={order.id} delay={idx * 0.05} maxTilt={5} scale={1.01}>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <div>
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    Order #{order.id}
                  </span>
                  <span className="ml-3 text-xs text-slate-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-cyan-500/10 px-3 py-1 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                    {order.status}
                  </span>
                  <span className="font-display font-bold text-lg">
                    {formatINR(order.total)}
                  </span>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.quantity}x {item.product_name}</span>
                    <span className="font-mono">{formatINR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      )}
    </div>
  );
}
