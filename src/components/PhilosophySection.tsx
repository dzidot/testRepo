import { motion } from 'framer-motion';
import { PHILOSOPHY_PILLARS } from '../data/siteData.js';

export function PhilosophySection() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
            The Anti-Mass-Tourism Charter
          </p>
          <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
            Why we leave the tour buses at the bottom of the ghat.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Animated dashed SVG route line connecting all 4 pillars (desktop) */}
          <svg
            viewBox="0 0 1200 60"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] right-0 left-0 hidden h-12 w-full lg:block"
          >
            <motion.path
              d="M 45 28 C 200 6, 260 50, 390 28 S 650 6, 790 28 S 1020 50, 1140 24"
              stroke="#D97B29"
              strokeWidth="1.75"
              strokeDasharray="6 8"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.25 }}
              whileInView={{ pathLength: 1, opacity: 0.7 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col justify-between rounded-sm border border-[#1E3528]/12 bg-[#F7F3EB] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1E3528]/20 bg-[#ECE3D3] font-mono text-[13px] font-bold text-[#1E3528] tabular-nums">
                      {pillar.number}
                    </span>
                    <span className="font-hand text-lg text-[#B9631B]">
                      {pillar.detail}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-[20px] leading-[1.28] font-semibold text-[#1E3528]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.64] text-[#5E554B]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
