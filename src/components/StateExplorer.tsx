import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { SECONDARY_REGIONS, STATE_TILES } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';

interface StateExplorerProps {
  onSelectState: (stateName: string) => void;
  onRequestSecondaryRegion: (regionName: string) => void;
}

export function StateExplorer({
  onSelectState,
  onRequestSecondaryRegion,
}: StateExplorerProps) {
  return (
    <section id="destinations" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
              Browse by State
            </p>
            <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
              Four southern regions, quietly mapped.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-relaxed text-[#5E554B]">
            Select any state below to filter our small-group itineraries and
            skip straight to its hidden trails.
          </p>
        </motion.div>

        {/* 4 Main State Polaroid Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STATE_TILES.map((state, idx) => (
            <motion.button
              key={state.name}
              type="button"
              onClick={() => onSelectState(state.name)}
              initial={{ opacity: 0, y: 28, rotate: state.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: state.tilt }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -6,
                rotate: 0,
                transition: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              whileTap={{ scale: 0.98 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group polaroid-frame polaroid-frame-hover relative flex h-full w-full flex-col bg-white p-2.5 pb-5 text-left transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ECE3D3]"
            >
              {/* Subtle masking tape accent on alternating polaroids */}
              {idx % 2 === 0 && (
                <span
                  aria-hidden="true"
                  className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-2"
                />
              )}

              <PolaroidImage
                src={state.image}
                alt={state.alt}
                caption={state.caption}
                coords={state.coords}
                aspectClass="aspect-[4/3]"
              />

              <div className="mt-4 flex flex-1 flex-col px-1">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#665C52] tabular-nums">
                  <span>{state.packageCount} Hidden Routes</span>
                  <span aria-hidden="true">·</span>
                  <span>{state.bestSeason}</span>
                </div>

                <h3 className="mt-1.5 font-serif text-[22px] font-semibold tracking-tight text-[#1E3528] transition-colors group-hover:text-[#B9631B]">
                  {state.name}
                </h3>

                <p className="mt-1.5 flex-1 text-[13px] leading-[1.58] text-[#5E554B]">
                  {state.teaser}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#1E3528]/10 pt-3">
                  <span className="font-hand text-[19px] leading-none text-[#2B2B2B]/80">
                    {state.caption}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#1E3528] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#D97B29]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Secondary Discovery Strip: Telangana & Puducherry */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-10 flex flex-col gap-4 border-y border-[#1E3528]/12 py-5 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-center gap-2.5 shrink-0">
            <Compass className="h-4 w-4 text-[#D97B29]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#5E554B]">
              Secondary Add-On Circuits
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {SECONDARY_REGIONS.map((region) => (
              <motion.button
                key={region.name}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onRequestSecondaryRegion(region.name)}
                className="group inline-flex items-center gap-2.5 rounded-sm border border-[#1E3528]/16 bg-[#F7F3EB] px-4 py-2 text-left transition-colors hover:border-[#D97B29] hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29]"
              >
                <span className="text-[13px] font-semibold text-[#1E3528]">
                  {region.name}
                </span>
                <span className="text-[#7A7065]" aria-hidden="true">·</span>
                <span className="text-[12px] text-[#5E554B]">
                  {region.highlights}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#D97B29] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
