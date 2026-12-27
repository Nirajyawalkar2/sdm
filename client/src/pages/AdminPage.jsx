import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderPlus,
  PackagePlus,
  Tag,
  ClipboardList,
  Trash2,
  ShieldAlert,
  PlusCircle,
  Power
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/currency';
import { MotionButton, MotionTab } from '../components/MotionPrimitives';

export default function AdminPage() {
  const { token, isAdmin } = useAuth();
  const [tab, setTab] = useState('orders'); // 'categories' | 'items' | 'discounts' | 'orders'
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');

  // Forms
  const [catForm, setCatForm] = useState({ name: '', description: '', icon: 'Gamepad2' });
  const [prodForm, setProdForm] = useState({
    name: '',
    category_id: '',
    price: '',
    original_price: '',
    stock: '25',
    description: '',
    image_url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
    badge: 'PRO',
    featured: true
  });
  const [discForm, setDiscForm] = useState({
    code: '',
    description: '',
    discount_type: 'percent',
    value: '',
    min_order: '0'
  });
  const [adminOrderForm, setAdminOrderForm] = useState({
    product_id: '',
    quantity: 1,
    customer_name: '',
    customer_email: '',
    customer_contact: '',
    shipping_address: ''
  });

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };

  const loadAll = async () => {
    const [c, p, d, o] = await Promise.all([
      fetch('/api/categories').then((r) => r.json()),
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/discounts').then((r) => r.json()),
      fetch('/api/orders', { headers }).then((r) => (r.ok ? r.json() : []))
    ]);
    setCategories(Array.isArray(c) ? c : []);
    setProducts(Array.isArray(p) ? p : []);
    setDiscounts(Array.isArray(d) ? d : []);
    setOrders(Array.isArray(o) ? o : []);
    if (Array.isArray(c) && c.length > 0 && !prodForm.category_id) {
      setProdForm((prev) => ({ ...prev, category_id: String(c[0].id) }));
    }
    if (Array.isArray(p) && p.length > 0 && !adminOrderForm.product_id) {
      setAdminOrderForm((prev) => ({ ...prev, product_id: String(p[0].id) }));
    }
  };

  useEffect(() => {
    if (isAdmin && token) loadAll();
  }, [isAdmin, token]);

  const notify = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(''), 3000);
  };

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h1 className="font-display text-2xl font-bold">Admin Access Required</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">
          Sign in with admin credentials (admn@gmail.com) to manage categories, items, discounts, and orders.
        </p>
        <Link to="/auth" className="rounded-xl bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-900">
          Go to Sign In
        </Link>
      </div>
    );
  }

  const handleAddCategory = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/categories', { method: 'POST', headers, body: JSON.stringify(catForm) });
    if (res.ok) {
      setCatForm({ name: '', description: '', icon: 'Gamepad2' });
      notify('Category added!');
      loadAll();
    }
  };

  const handleDeleteCategory = async (id) => {
    await fetch(`/api/categories/${id}`, { method: 'DELETE', headers });
    notify('Category deleted');
    loadAll();
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/products', { method: 'POST', headers, body: JSON.stringify(prodForm) });
    if (res.ok) {
      setProdForm((prev) => ({ ...prev, name: '', price: '', original_price: '', description: '' }));
      notify('Product added to catalog!');
      loadAll();
    }
  };

  const handleDeleteProduct = async (id) => {
    await fetch(`/api/products/${id}`, { method: 'DELETE', headers });
    notify('Product removed');
    loadAll();
  };

  const handleAddDiscount = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/discounts', { method: 'POST', headers, body: JSON.stringify(discForm) });
    if (res.ok) {
      setDiscForm({ code: '', description: '', discount_type: 'percent', value: '', min_order: '0' });
      notify('Discount code created!');
      loadAll();
    }
  };

  const handleToggleDiscount = async (id) => {
    await fetch(`/api/discounts/${id}/toggle`, { method: 'PATCH', headers });
    loadAll();
  };

  const handleDeleteDiscount = async (id) => {
    await fetch(`/api/discounts/${id}`, { method: 'DELETE', headers });
    notify('Discount deleted');
    loadAll();
  };

  const handleStatusChange = async (orderId, status) => {
    await fetch(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ status })
    });
    notify(`Order #${orderId} updated to ${status}`);
    loadAll();
  };

  const handleAdminPlaceOrder = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        items: [{ product_id: Number(adminOrderForm.product_id), quantity: Number(adminOrderForm.quantity) }],
        customer_name: adminOrderForm.customer_name,
        customer_email: adminOrderForm.customer_email,
        customer_contact: adminOrderForm.customer_contact.replace(/\D/g, '').slice(0, 10),
        shipping_address: adminOrderForm.shipping_address
      })
    });
    if (res.ok) {
      setAdminOrderForm((prev) => ({
        ...prev,
        customer_name: '',
        customer_email: '',
        customer_contact: '',
        shipping_address: ''
      }));
      notify('Order placed successfully!');
      loadAll();
    }
  };

  const tabs = [
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'items', label: 'Items', icon: PackagePlus },
    { id: 'categories', label: 'Categories', icon: FolderPlus },
    { id: 'discounts', label: 'Discounts', icon: Tag }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead title="Admin Console — ny Gaming" description="Manage categories, gaming gear items, discounts, and orders." />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            ny Control Center
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
        </div>
        {msg && (
          <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {msg}
          </div>
        )}
      </div>

      {/* Tabs (2D/3D/4D Animated) */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <MotionTab
              key={t.id}
              active={tab === t.id}
              layoutId="adminConsoleTab"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                tab === t.id
                  ? 'text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </MotionTab>
          );
        })}
      </div>

      {/* TAB: CATEGORIES */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddCategory} className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 h-fit">
            <h2 className="font-display text-lg font-bold">Add Category</h2>
            <input
              type="text"
              required
              placeholder="Category Name (e.g. VR Headsets)"
              value={catForm.name}
              onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Short Description"
              value={catForm.description}
              onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
            />
            <select
              value={catForm.icon}
              onChange={(e) => setCatForm({ ...catForm, icon: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
            >
              <option value="Gamepad2">Gamepad Icon</option>
              <option value="Mouse">Mouse Icon</option>
              <option value="Keyboard">Keyboard Icon</option>
              <option value="Headphones">Headset Icon</option>
              <option value="Monitor">Monitor Icon</option>
              <option value="Mic">Mic Icon</option>
              <option value="Cpu">Hardware / VR Icon</option>
            </select>
            <button type="submit" className="w-full rounded-xl bg-slate-900 dark:bg-white py-2.5 text-sm font-bold text-white dark:text-slate-900 cursor-pointer">
              Create Category
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div>
                  <h3 className="font-display font-bold">{c.name}</h3>
                  <p className="text-xs text-slate-500">{c.description} · {c.product_count} items</p>
                </div>
                <button onClick={() => handleDeleteCategory(c.id)} className="text-slate-400 hover:text-rose-500 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ITEMS / PRODUCTS */}
      {tab === 'items' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddProduct} className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 h-fit">
            <h2 className="font-display text-lg font-bold">Add Gaming Item</h2>
            <input
              type="text"
              required
              placeholder="Product Name"
              value={prodForm.name}
              onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
            <select
              value={prodForm.category_id}
              onChange={(e) => setProdForm({ ...prodForm, category_id: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                step="1"
                required
                placeholder="Price (₹)"
                value={prodForm.price}
                onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
              />
              <input
                type="number"
                step="1"
                placeholder="MRP (₹)"
                value={prodForm.original_price}
                onChange={(e) => setProdForm({ ...prodForm, original_price: e.target.value })}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
              />
              <input
                type="number"
                required
                placeholder="Stock"
                value={prodForm.stock}
                onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Badge (e.g. 8K POLLING, NEW)"
              value={prodForm.badge}
              onChange={(e) => setProdForm({ ...prodForm, badge: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
            <input
              type="url"
              required
              placeholder="Image URL"
              value={prodForm.image_url}
              onChange={(e) => setProdForm({ ...prodForm, image_url: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Product Description"
              value={prodForm.description}
              onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                checked={prodForm.featured}
                onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })}
              />
              Feature on Homepage
            </label>
            <MotionButton type="submit" className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-2.5 text-sm font-bold text-white cursor-pointer">
              Add Item to Store
            </MotionButton>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex items-center gap-3">
                  <img src={p.image_url} alt={p.name} className="h-12 w-14 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-display font-bold text-sm">{p.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">
                      {formatINR(p.price)} · Stock: {p.stock} · {p.category_name}
                    </p>
                  </div>
                </div>
                <button onClick={() => handleDeleteProduct(p.id)} className="text-slate-400 hover:text-rose-500 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: DISCOUNTS */}
      {tab === 'discounts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddDiscount} className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 h-fit">
            <h2 className="font-display text-lg font-bold">Add Discount Code</h2>
            <input
              type="text"
              required
              placeholder="Code (e.g. WINTER25)"
              value={discForm.code}
              onChange={(e) => setDiscForm({ ...discForm, code: e.target.value.toUpperCase() })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm font-mono uppercase"
            />
            <input
              type="text"
              placeholder="Description"
              value={discForm.description}
              onChange={(e) => setDiscForm({ ...discForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={discForm.discount_type}
                onChange={(e) => setDiscForm({ ...discForm, discount_type: e.target.value })}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
              >
                <option value="percent">Percent (%)</option>
                <option value="fixed">Fixed (₹)</option>
              </select>
              <input
                type="number"
                step="1"
                required
                placeholder="Value"
                value={discForm.value}
                onChange={(e) => setDiscForm({ ...discForm, value: e.target.value })}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
              />
            </div>
            <input
              type="number"
              placeholder="Min Order (₹)"
              value={discForm.min_order}
              onChange={(e) => setDiscForm({ ...discForm, min_order: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
            <MotionButton type="submit" className="w-full rounded-xl bg-slate-900 dark:bg-white py-2.5 text-sm font-bold text-white dark:text-slate-900 cursor-pointer">
              Create Discount
            </MotionButton>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {discounts.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{d.code}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${d.active ? 'bg-emerald-500/15 text-emerald-600' : 'bg-slate-200 text-slate-500'}`}>
                      {d.active ? 'ACTIVE' : 'PAUSED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {d.discount_type === 'percent' ? `${d.value}% OFF` : `${formatINR(d.value)} OFF`} · Min: {formatINR(d.min_order)} · {d.description}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => handleToggleDiscount(d.id)} title="Toggle Active" className="text-slate-500 hover:text-cyan-500 cursor-pointer">
                    <Power className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDeleteDiscount(d.id)} className="text-slate-400 hover:text-rose-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ORDERS (VIEW + PLACE ORDERS) */}
      {tab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Admin Place Order */}
          <form onSubmit={handleAdminPlaceOrder} className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 h-fit">
            <h2 className="font-display text-lg font-bold flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-cyan-500" /> Place Order (Admin)
            </h2>
            <select
              value={adminOrderForm.product_id}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, product_id: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({formatINR(p.price)})</option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              required
              value={adminOrderForm.quantity}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, quantity: e.target.value })}
              placeholder="Quantity"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Customer Name"
              value={adminOrderForm.customer_name}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, customer_name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Customer Email"
              value={adminOrderForm.customer_email}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, customer_email: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              maxLength={10}
              placeholder="Contact No (Max 10 digits)"
              value={adminOrderForm.customer_contact}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, customer_contact: e.target.value.replace(/\D/g, '').slice(0, 10) })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono"
            />
            <textarea
              required
              rows={2}
              placeholder="Shipping Address"
              value={adminOrderForm.shipping_address}
              onChange={(e) => setAdminOrderForm({ ...adminOrderForm, shipping_address: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            />
            <MotionButton type="submit" className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-2.5 text-sm font-bold text-white cursor-pointer">
              Place Order
            </MotionButton>
          </form>

          {/* All Orders List */}
          <div className="lg:col-span-8 space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-slate-500">
                No orders yet.
              </div>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                    <div>
                      <span className="font-mono font-bold">Order #{o.id}</span>
                      <span className="ml-2 text-xs text-slate-500">· {o.customer_name} ({o.customer_contact})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-xs font-semibold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <span className="font-display font-bold text-base">{formatINR(o.total)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">Ship to: {o.shipping_address}</p>
                  <div className="space-y-1 text-xs">
                    {o.items?.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.quantity}x {item.product_name}</span>
                        <span className="font-mono">{formatINR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
