import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NyLogo from './NyLogo';

/**
 * Pro-grade Cinematic 3D HUD & Volumetric Screen-Pop Entrance.
 * Features a 3D perspective warp floor, counter-rotating gyroscopic HUD rings,
 * plasma shockwave, and Z-axis monogram surge out of the screen.
 */
export default function ScreenPopIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.35, filter: 'blur(16px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1400 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#03050c] overflow-hidden select-none"
        >
          {/* Ambient 4D Volumetric Plasma Glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.18)_0%,rgba(124,58,237,0.1)_35%,transparent_70%)]" />

          {/* 3D Perspective Cyber-Grid Floor rushing forward */}
          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: [0, 0.55, 0.4], y: [120, 0, -20] }}
            transition={{ duration: 2.1, ease: 'easeOut' }}
            style={{
              transform: 'perspective(500px) rotateX(72deg)',
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.22) 1px, transparent 1px)',
              backgroundSize: '48px 48px'
            }}
            className="pointer-events-none absolute -bottom-24 left-[-20%] right-[-20%] h-[65vh] [mask-image:linear-gradient(to_top,black_10%,transparent_90%)]"
          />

          {/* HUD Corner Brackets */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="pointer-events-none absolute inset-5 sm:inset-10 flex flex-col justify-between font-mono text-[10px] sm:text-xs text-cyan-400/75"
          >
            <div className="flex justify-between">
              <div className="border-l-2 border-t-2 border-cyan-400/60 pl-3 pt-2">
                <p className="font-bold tracking-widest">NY.LAB // CORE_OS</p>
                <p className="text-slate-500">POLLING: 8000HZ SYNC</p>
              </div>
              <div className="border-r-2 border-t-2 border-violet-400/60 pr-3 pt-2 text-right">
                <p className="font-bold tracking-widest text-violet-400">0.125MS LATENCY</p>
                <p className="text-slate-500">HALL-EFFECT READY</p>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="border-l-2 border-b-2 border-violet-400/60 pl-3 pb-2">
                <p className="text-slate-400">REGION: GLOBAL // INR (₹)</p>
              </div>
              <div className="border-r-2 border-b-2 border-cyan-400/60 pr-3 pb-2 text-right">
                <p className="text-cyan-400">PRO ESPORTS HARDWARE</p>
              </div>
            </div>
          </motion.div>

          {/* Counter-Rotating Gyroscopic SVG HUD Rings */}
          <motion.svg
            viewBox="0 0 300 300"
            initial={{ scale: 0.2, opacity: 0, rotate: -90 }}
            animate={{ scale: [0.2, 1.15, 1], opacity: [0, 0.8, 0.65], rotate: 180 }}
            transition={{ duration: 2.1, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
            fill="none"
          >
            <circle
              cx="150"
              cy="150"
              r="138"
              stroke="url(#hudRing1)"
              strokeWidth="1.5"
              strokeDasharray="18 10 4 10"
            />
            <defs>
              <linearGradient id="hudRing1" x1="0" y1="0" x2="300" y2="300">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </motion.svg>

          <motion.svg
            viewBox="0 0 300 300"
            initial={{ scale: 0.15, opacity: 0, rotate: 90 }}
            animate={{ scale: [0.15, 1.05, 0.92], opacity: [0, 0.7, 0.5], rotate: -180 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[330px] sm:w-[330px]"
            fill="none"
          >
            <circle
              cx="150"
              cy="150"
              r="132"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeDasharray="6 14"
              opacity="0.7"
            />
          </motion.svg>

          {/* Expanding Plasma Shockwave */}
          <motion.div
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: [0.1, 2.8], opacity: [0.8, 0] }}
            transition={{ delay: 0.35, duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute h-56 w-56 rounded-full border-2 border-cyan-400/70 shadow-[0_0_80px_rgba(34,211,238,0.6)]"
          />

          {/* Main 3D Prism Stage rushing out of the laptop screen */}
          <motion.div
            initial={{ scale: 0.08, z: -1000, rotateX: 48, rotateY: -32, opacity: 0 }}
            animate={{
              scale: [0.08, 1.24, 1.05],
              z: [-1000, 220, 70],
              rotateX: [48, -8, 0],
              rotateY: [-32, 8, 0],
              opacity: [0, 1, 1]
            }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative z-10 flex flex-col items-center gap-6 text-center px-6"
          >
            {/* Glassmorphic Prism Core */}
            <div className="relative rounded-[2rem] p-[2px] bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 shadow-[0_0_100px_rgba(6,182,212,0.5)]">
              <div className="rounded-[calc(2rem-2px)] bg-slate-950/90 backdrop-blur-2xl p-7 sm:p-8">
                <NyLogo size="lg" showWordmark={false} />
              </div>
            </div>

            {/* Wordmark & Live Telemetry Boot Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="space-y-3 w-64 sm:w-72"
            >
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  ny<span className="text-cyan-400">.</span> ESPORTS
                </h2>
                <p className="font-mono text-[11px] tracking-[0.32em] text-cyan-400 uppercase mt-1">
                  Zero-Latency Hardware
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden p-[1px]">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.25, duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                  />
                </div>
                <p className="font-mono text-[10px] text-slate-400 tracking-widest">
                  CALIBRATING 8000HZ TELEMETRY...
                </p>
              </div>
            </motion.div>
          </motion.div>

          <button
            onClick={() => setVisible(false)}
            className="absolute bottom-7 right-7 z-20 rounded-xl border border-cyan-500/30 bg-slate-900/70 backdrop-blur-md px-4 py-1.5 font-mono text-xs text-cyan-300 hover:bg-cyan-500/20 transition-colors cursor-pointer"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
