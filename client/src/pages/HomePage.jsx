import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  Globe,
  Cpu,
  Mouse,
  Keyboard,
  Headphones,
  Gamepad2,
  Monitor,
  Mic,
  Armchair,
  Sparkles,
  BookOpen
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ProductCard from '../components/ProductCard';
import { TiltCard3D } from '../components/MotionPrimitives';

const iconMap = { Mouse, Keyboard, Headphones, Gamepad2, Monitor, Mic, Cpu, Armchair };

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('/api/categories').then((r) => r.json()).then(setCategories).catch(() => {});
    fetch('/api/products?featured=true').then((r) => r.json()).then(setFeatured).catch(() => {});
    fetch('/api/blogs').then((r) => r.json()).then(setBlogs).catch(() => {});
  }, []);

  return (
    <div>
      <SeoHead
        title="ny — Pro Gaming Accessories & Esports Gear for Global Gamers"
        description="Shop ny for 8000Hz wireless gaming mice, Hall-Effect rapid trigger keyboards, planar magnetic headsets, 360Hz QD-OLED monitors, and technical esports blogs."
        keywords="ny gaming, gaming accessories, 8000Hz gaming mouse, hall effect keyboard, rapid trigger, esports headset, 360Hz OLED monitor"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/60 dark:border-slate-800/60 bg-gradient-to-b from-white/50 via-transparent to-transparent dark:from-slate-950/30 dark:via-transparent dark:to-transparent">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/15" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-violet-400/15 blur-3xl dark:bg-violet-600/15" />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-300">
                <Zap className="w-3.5 h-3.5" />
                <span>SUB-0.125MS ESPORTS HARDWARE // GLOBAL SHIPPING</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Engineered for{' '}
                <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                  Zero-Latency
                </span>{' '}
                Dominance.
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                From 39g carbon 8KHz mice to 0.1mm Rapid Trigger Hall-Effect keyboards and 360Hz QD-OLED displays — <strong className="text-slate-900 dark:text-white">ny</strong> equips global gamers with tournament-grade precision.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.div whileHover={{ scale: 1.04, rotateX: -5, rotateY: 5, y: -2 }} whileTap={{ scale: 0.95 }} style={{ perspective: 600 }}>
                  <Link
                    to="/shop"
                    className="btn-4d aurora-4d relative overflow-hidden inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25"
                  >
                    Shop Pro Gear <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04, rotateX: -5, rotateY: -5, y: -2 }} whileTap={{ scale: 0.95 }} style={{ perspective: 600 }}>
                  <Link
                    to="/blogs"
                    className="btn-4d relative overflow-hidden inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-500 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-cyan-500" />
                    Read Tech Lab
                  </Link>
                </motion.div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-slate-200/80 dark:border-slate-800">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">8000Hz</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Native Polling</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">0.1mm</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Rapid Trigger</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">140+</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Countries Shipped</p>
                </div>
              </div>
            </motion.div>

            {/* Hero Showcase Card (3D Pop-Out) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, z: -260, rotateX: 16 }}
              animate={{ opacity: 1, scale: 1, z: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: 1100 }}
              className="lg:col-span-5"
            >
              <TiltCard3D maxTilt={8} scale={1.02}>
                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-3 shadow-2xl shadow-cyan-500/15">
                  <img
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80"
                    alt="ny Esports Pro Setup"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  <div className="mt-3 flex items-center justify-between rounded-2xl bg-slate-50 dark:bg-slate-950 px-4 py-3 border border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                        CODE: NYPRO20 (20% OFF ₹12,000+)
                      </span>
                    </div>
                    <Link to="/shop" className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
                      Claim →
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Full Gaming Ecosystem
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Shop by Category
            </h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat, idx) => {
            const Icon = iconMap[cat.icon] || Gamepad2;
            return (
              <TiltCard3D key={cat.id} delay={idx * 0.04} maxTilt={11} scale={1.04}>
                <Link
                  to={`/shop?category=${cat.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/80 backdrop-blur-md p-4 sm:p-5 hover:shadow-xl hover:shadow-cyan-500/15 transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {cat.product_count} {cat.product_count === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </Link>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Featured Gear */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Tournament Proven
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Featured Flagship Gear
            </h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
            Explore Store →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Interactive Latency & Telemetry Comparison */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 p-6 sm:p-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-block rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-mono font-bold text-cyan-400">
                NY HARDWARE TELEMETRY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Why Pro Players Switch to 8KHz & Hall-Effect
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Every millisecond matters on 360Hz+ OLED displays. Compare standard gaming peripherals against ny's sub-millisecond hardware stack.
              </p>
              <Link
                to="/esports"
                className="inline-flex items-center gap-2 pt-2 text-xs font-mono font-bold text-cyan-400 hover:underline"
              >
                EXPLORE ESPORTS ARENA BENCHMARKS →
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-cyan-400 font-bold">ny Viper-X 8K (0.125ms Polling)</span>
                  <span>8000 Hz</span>
                </div>
                <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '96%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-400">Standard 1000Hz Gaming Mouse (1.0ms)</span>
                  <span className="text-slate-400">1000 Hz</span>
                </div>
                <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '24%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full bg-slate-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-emerald-400 font-bold">ny Apex-65 Hall-Effect Rapid Trigger (0.1mm)</span>
                  <span>0.18 ms</span>
                </div>
                <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '94%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Blogs Preview (SEO & Organic Traffic) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" /> ny Engineering Lab
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Technical Deep Dives & Benchmarks
              </h2>
            </div>
            <Link to="/blogs" className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
              All Technical Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((blog, idx) => (
              <TiltCard3D key={blog.id} delay={idx * 0.06} maxTilt={8} scale={1.03}>
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-cyan-500/50 transition-all"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                    <img
                      src={blog.cover_image}
                      alt={blog.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="card-scanline" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-cyan-600 dark:text-cyan-400 mb-2">
                      <span>{blog.category}</span>
                      <span>{blog.read_time}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
                      {blog.excerpt}
                    </p>
                  </div>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Global Trust Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Globe className="w-4 h-4" /> GLOBAL GAMERS NETWORK
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Use code <span className="text-cyan-400 font-mono">GLOBAL10</span> for 10% off your first order
            </h3>
            <p className="text-sm text-slate-300">
              Worldwide tracked delivery, SHA1-secured accounts, and 2-year hardware replacement warranty.
            </p>
          </div>
          <Link
            to="/shop"
            className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-cyan-400 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
