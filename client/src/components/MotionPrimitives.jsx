import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

/**
 * 3D/4D Tilt Card powered by react-parallax-tilt + Framer Motion Z-depth pop-in.
 * Use on all big and small cards across the site.
 */
export function TiltCard3D({
  children,
  className = '',
  delay = 0,
  maxTilt = 9,
  scale = 1.03,
  glare = true
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, rotateX: 14, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(delay, 0.35), ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <Tilt
        tiltMaxAngleX={maxTilt}
        tiltMaxAngleY={maxTilt}
        perspective={1000}
        scale={scale}
        transitionSpeed={450}
        glareEnable={glare}
        glareMaxOpacity={0.2}
        glareColor="#22d3ee"
        glarePosition="all"
        glareBorderRadius="1rem"
        className={`card-futuristic h-full ${className}`}
      >
        {children}
      </Tilt>
    </motion.div>
  );
}

/**
 * 2D + 3D + 4D (continuous holographic sweep) animated button.
 */
export function MotionButton({
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={
        disabled
          ? undefined
          : {
              scale: 1.05,
              rotateX: -8,
              rotateY: 8,
              y: -3,
              boxShadow: '0 16px 34px -10px rgba(6, 182, 212, 0.55)'
            }
      }
      whileTap={disabled ? undefined : { scale: 0.94, rotateX: 5, y: 1 }}
      transition={{ type: 'spring', stiffness: 440, damping: 18 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className={`btn-4d aurora-4d relative overflow-hidden ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

/**
 * 3D/4D Animated Tab Button with shared-element layoutId pill.
 */
export function MotionTab({ active, layoutId = 'activeTabPill', onClick, children, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.06, rotateX: -7, rotateY: 7, y: -2 }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 700 }}
      className={`btn-4d relative overflow-hidden cursor-pointer ${className}`}
    >
      {active && (
        <motion.span
          layoutId={layoutId}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          className="aurora-4d absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 shadow-lg shadow-cyan-500/35"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
