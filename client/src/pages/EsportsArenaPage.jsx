import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Cpu, ShieldCheck, Globe, Zap, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import NyLogo from '../components/NyLogo';
import { TiltCard3D } from '../components/MotionPrimitives';

const benchmarks = [
  { metric: '0.125 ms', label: '8KHz Wireless Polling Interval', detail: '8x faster cursor frame delivery vs 1000Hz legacy mice' },
  { metric: '0.10 mm', label: 'Hall-Effect Rapid Trigger Reset', detail: 'Zero mechanical debounce delay for instant counter-strafes' },
  { metric: '0.03 ms', label: 'QD-OLED GtG Pixel Response', detail: 'Zero ghosting across 360Hz competitive refresh rates' },
  { metric: '< 12 ms', label: 'Planar 2.4GHz Audio Latency', detail: '24-bit/96kHz uncompressed HRTF footstep imaging' }
];

export default function EsportsArenaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <SeoHead
        title="ny Esports Arena — Pro Hardware Standards & Global Warranty"
        description="Discover ny's tournament-grade engineering standards, 0.125ms 8KHz telemetry, and 2-year global esports replacement warranty."
      />

      {/* Arena Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 sm:p-14 text-white">
        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-mono font-bold text-amber-300">
            <Trophy className="w-3.5 h-3.5" /> TOURNAMENT CERTIFIED STANDARD
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Built for LAN Stages & Ranked Grinds Worldwide.
          </h1>
          <p className="text-slate-300 leading-relaxed">
            Every <strong>ny</strong> peripheral undergoes 100-hour automated actuation stress testing, RF interference shielding for crowded LAN arenas, and factory-calibrated sensor alignment.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-bold text-white"
            >
              Equip Tournament Gear <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Read Engineering Papers
            </Link>
          </div>
        </div>
        <div className="hidden lg:flex absolute right-14 top-1/2 -translate-y-1/2 opacity-90">
          <NyLogo size="lg" showWordmark={false} />
        </div>
      </div>

      {/* Telemetry Benchmarks */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Verified Lab Telemetry
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">
            Sub-Millisecond Engineering
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benchmarks.map((b, idx) => (
            <TiltCard3D key={b.label} delay={idx * 0.08} maxTilt={11} scale={1.04}>
              <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6">
                <p className="font-mono text-3xl font-bold bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                  {b.metric}
                </p>
                <h3 className="font-display font-bold text-slate-900 dark:text-white mt-2">{b.label}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{b.detail}</p>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TiltCard3D maxTilt={9} scale={1.03}>
          <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 space-y-2">
            <Cpu className="w-7 h-7 text-cyan-500" />
            <h3 className="font-display text-lg font-bold">Zero-Bloat Firmware</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Configure DPI, Rapid Trigger curves, and 8KHz polling directly in onboard memory with zero background CPU overhead.
            </p>
          </div>
        </TiltCard3D>
        <TiltCard3D delay={0.08} maxTilt={9} scale={1.03}>
          <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 space-y-2">
            <ShieldCheck className="w-7 h-7 text-violet-500" />
            <h3 className="font-display text-lg font-bold">2-Year Express Swap</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Every ny mouse, keyboard, and headset is backed by our global advance-replacement hardware warranty.
            </p>
          </div>
        </TiltCard3D>
        <TiltCard3D delay={0.16} maxTilt={9} scale={1.03}>
          <div className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 space-y-2">
            <Globe className="w-7 h-7 text-emerald-500" />
            <h3 className="font-display text-lg font-bold">140+ Country Logistics</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Air-freight fulfillment hubs across North America, Europe, and Asia-Pacific with tracked delivery.
            </p>
          </div>
        </TiltCard3D>
      </div>
    </div>
  );
}
