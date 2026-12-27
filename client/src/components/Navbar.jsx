import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Sun,
  Moon,
  Menu,
  X,
  User,
  ShieldCheck,
  LogOut,
  Package,
  ChevronDown,
  Search,
  Zap,
  Globe,
  Flame,
  Trophy,
  Mouse,
  Keyboard,
  Headphones,
  Gamepad2,
  Monitor,
  Mic,
  Cpu,
  Armchair
} from 'lucide-react';
import NyLogo from './NyLogo';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const iconMap = { Mouse, Keyboard, Headphones, Gamepad2, Monitor, Mic, Cpu, Armchair };

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `btn-4d relative overflow-hidden inline-flex items-center px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
      isActive
        ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50/90 dark:bg-cyan-950/60 font-semibold shadow-sm shadow-cyan-500/20 border border-cyan-500/30'
        : 'text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top Global Telemetry & Promo Bar */}
      <div className="bg-slate-950 text-slate-200 border-b border-slate-800/80">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-[11px] font-mono">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-cyan-400 font-semibold">
              <Zap className="w-3 h-3" /> 8000HZ CERTIFIED ESPORTS GEAR
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <NyLogo size="sm" showWordmark={false} animated={false} />
              <span>FREE EXPRESS DELIVERY OVER ₹12,000</span>
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/deals" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
              CODE: NYPRO20 (20% OFF)
            </Link>
            <span className="hidden md:inline text-slate-600">·</span>
            <span className="hidden md:inline text-slate-400">INDIA / INR (₹)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
          <Link to="/" className="shrink-0">
            <NyLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>

            {/* Shop Gear with Interactive Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50/90 dark:bg-cyan-950/60 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`
                }
              >
                Shop Gear <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </NavLink>

              <AnimatePresence>
                {megaOpen && categories.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-[540px]"
                  >
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xl grid grid-cols-2 gap-2">
                      {categories.map((cat) => {
                        const Icon = iconMap[cat.icon] || Gamepad2;
                        return (
                          <Link
                            key={cat.id}
                            to={`/shop?category=${cat.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{cat.name}</p>
                              <p className="text-[11px] text-slate-500 truncate">{cat.product_count} products</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/deals" className={navLinkClass}>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-rose-500" /> Pro Deals
              </span>
            </NavLink>

            <NavLink to="/esports" className={navLinkClass}>
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-amber-500" /> Esports Arena
              </span>
            </NavLink>

            <NavLink to="/blogs" className={navLinkClass}>Tech Blogs</NavLink>

            {user && <NavLink to="/orders" className={navLinkClass}>My Orders</NavLink>}

            {isAdmin && (
              <NavLink to="/admin" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5 text-violet-600 dark:text-violet-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> Admin
                </span>
              </NavLink>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Quick Search */}
            <AnimatePresence>
              {searchOpen && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 190, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleQuickSearch}
                  className="hidden sm:block overflow-hidden"
                >
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 8KHz, OLED..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                  />
                </motion.form>
              )}
            </AnimatePresence>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Quick Search"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.08, rotateY: 15, rotateX: -10 }}
              whileTap={{ scale: 0.9, rotateZ: -15 }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              style={{ transformStyle: 'preserve-3d', perspective: 500 }}
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Theme"
              className="btn-4d relative overflow-hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </motion.button>

            {/* Cart Button */}
            <motion.div whileHover={{ scale: 1.05, rotateX: -6, rotateY: 6 }} whileTap={{ scale: 0.95 }} style={{ perspective: 500 }}>
              <Link
                to="/cart"
                className="btn-4d relative overflow-hidden flex h-9 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 px-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
              >
                <ShoppingCart className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span className="hidden sm:inline text-xs font-semibold">Cart</span>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-1.5 text-[11px] font-bold text-white"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </Link>
            </motion.div>

            {/* Auth / User */}
            {user ? (
              <div className="hidden lg:flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-800">
                  <User className="w-4 h-4 text-cyan-500" />
                  <span className="text-xs font-semibold max-w-[100px] truncate">{user.name}</span>
                </div>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  title="Logout"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-rose-500 hover:border-rose-500/40 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="hidden lg:inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-cyan-600 dark:hover:bg-cyan-400 transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
            >
              <div className="flex flex-col gap-1 p-4">
                <NavLink to="/" onClick={() => setMobileOpen(false)} className={navLinkClass}>Home</NavLink>
                <NavLink to="/shop" onClick={() => setMobileOpen(false)} className={navLinkClass}>Shop Gear</NavLink>
                <NavLink to="/deals" onClick={() => setMobileOpen(false)} className={navLinkClass}>Pro Deals</NavLink>
                <NavLink to="/esports" onClick={() => setMobileOpen(false)} className={navLinkClass}>Esports Arena</NavLink>
                <NavLink to="/blogs" onClick={() => setMobileOpen(false)} className={navLinkClass}>Tech Blogs</NavLink>
                {user && (
                  <NavLink to="/orders" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                    <span className="inline-flex items-center gap-2"><Package className="w-4 h-4" /> My Orders</span>
                  </NavLink>
                )}
                {isAdmin && (
                  <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                    <span className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400">
                      <ShieldCheck className="w-4 h-4" /> Admin Console
                    </span>
                  </NavLink>
                )}
                <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800">
                  {user ? (
                    <button
                      onClick={() => { logout(); setMobileOpen(false); navigate('/'); }}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 py-2.5 text-sm font-semibold"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out ({user.name})
                    </button>
                  ) : (
                    <Link
                      to="/auth"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full text-center rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-2.5 text-sm font-semibold text-white"
                    >
                      Sign In / Register
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
