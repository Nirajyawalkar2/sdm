import { motion } from 'framer-motion';

/**
 * Hyper-realistic animated ny monogram matching the user's faceted geometric logo.
 * Adapts to Light (obsidian metallic) & Dark (platinum/cyan rim) themes with specular sweep.
 */
export default function NyLogo({ size = 'md', showWordmark = true, animated = true }) {
  const dim = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  return (
    <div className="group inline-flex items-center gap-3 select-none">
      <motion.div
        whileHover={{ scale: 1.08, rotateY: 12, rotateX: -6 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        style={{ perspective: 600 }}
        className="relative flex items-center justify-center"
      >
        {/* Ambient holographic glow behind logo */}
        <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-cyan-500/0 via-cyan-500/20 to-violet-500/0 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />

        <svg
          viewBox="0 0 120 120"
          className={`${dim} relative drop-shadow-[0_4px_10px_rgba(6,182,212,0.18)] dark:drop-shadow-[0_4px_14px_rgba(6,182,212,0.35)]`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Metallic dark fill for light mode */}
            <linearGradient id="nyFacetLight" x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            {/* Platinum/cyber fill for dark mode */}
            <linearGradient id="nyFacetDark" x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Animated specular sheen */}
            <linearGradient id="nySheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(34,211,238,0.85)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              {animated && (
                <animateTransform
                  attributeName="gradientTransform"
                  type="translate"
                  from="-1 -1"
                  to="1 1"
                  dur="3.4s"
                  repeatCount="indefinite"
                />
              )}
            </linearGradient>
          </defs>

          {/* Exact faceted geometric 'ny' monogram path */}
          <motion.path
            initial={animated ? { opacity: 0, scale: 0.9 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            d="M16 32 L36 18 L47 26 L65 14 L82 27 L82 14 L100 26 L100 94 L82 108 L63 94 L77 83 L82 87 L82 72 L68 83 L50 70 L50 42 L38 33 L47 40 L47 84 L30 72 L30 42 L16 32 Z M50 70 L68 83 L82 72 L82 40 L65 27 L50 38 L50 70 Z"
            fillRule="evenodd"
            clipRule="evenodd"
            className="fill-[url(#nyFacetLight)] dark:fill-[url(#nyFacetDark)] transition-colors duration-300"
          />

          {/* Specular metallic sweep overlay */}
          <path
            d="M16 32 L36 18 L47 26 L65 14 L82 27 L82 14 L100 26 L100 94 L82 108 L63 94 L77 83 L82 87 L82 72 L68 83 L50 70 L50 42 L38 33 L47 40 L47 84 L30 72 L30 42 L16 32 Z M50 70 L68 83 L82 72 L82 40 L65 27 L50 38 L50 70 Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="url(#nySheen)"
            opacity="0.65"
          />
        </svg>
      </motion.div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1">
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              ny
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
          </div>
          <span className="text-[9px] font-mono font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Pro Esports Lab
          </span>
        </div>
      )}
    </div>
  );
}
