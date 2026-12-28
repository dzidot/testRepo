import { motion } from 'framer-motion';

interface RouteTrailDividerProps {
  label?: string;
  variant?: 'gentle' | 'loop' | 'dip';
  className?: string;
}

/**
 * Delicate dashed SVG trail divider that draws itself smoothly as the user scrolls.
 */
export function RouteTrailDivider({
  label,
  variant = 'gentle',
  className = '',
}: RouteTrailDividerProps) {
  const pathMap = {
    gentle: 'M 20 26 C 240 2, 460 50, 680 24 S 1020 4, 1180 26',
    loop: 'M 20 28 C 210 52, 390 2, 580 28 C 770 54, 980 6, 1180 24',
    dip: 'M 20 14 Q 320 56, 600 22 T 1180 18',
  };

  return (
    <div
      className={`relative mx-auto flex max-w-6xl items-center justify-center px-6 py-4 sm:py-6 ${className}`}
      aria-hidden={!label}
    >
      <svg
        viewBox="0 0 1200 54"
        fill="none"
        preserveAspectRatio="none"
        className="h-10 w-full overflow-visible sm:h-12"
      >
        <motion.path
          d={pathMap[variant]}
          stroke="#8C7E6D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.65 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Trailhead marker dots */}
        <motion.circle
          cx="20"
          cy={variant === 'dip' ? 14 : variant === 'loop' ? 28 : 26}
          r="3.5"
          fill="#1E3528"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
        />
        <motion.circle
          cx="1180"
          cy={variant === 'dip' ? 18 : variant === 'loop' ? 24 : 26}
          r="3.5"
          fill="#D97B29"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: 1.15 }}
        />
      </svg>

      {label && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="absolute bg-[#ECE3D3] px-4 font-mono text-[11px] tracking-[0.14em] text-[#5E554B]"
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
