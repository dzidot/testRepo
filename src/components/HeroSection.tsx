import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ChevronDown } from 'lucide-react';
import { MAIN_STATES, TERRAIN_VIBES } from '../data/siteData.js';
import { HeroCollage } from './HeroCollage';

interface HeroSectionProps {
  onQuickSearch: (state: string, vibe: string) => void;
}

export function HeroSection({ onQuickSearch }: HeroSectionProps) {
  const [selectedState, setSelectedState] = useState('All');
  const [selectedVibe, setSelectedVibe] = useState('All Vibes');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(selectedState, selectedVibe);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column: Editorial Headline + Quick Package Finder */}
        <div className="lg:col-span-5 xl:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CURATED OFFBEAT EXPEDITIONS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="headline-balance font-serif text-[clamp(2.5rem,4.6vw,4.05rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#1E3528]"
          >
            South India, <span className="italic font-normal text-[#B9631B]">off the</span> tourist map.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-[46ch] text-[15px] leading-[1.68] text-[#2B2B2B]/85 sm:text-[16px]"
          >
            Small-group journeys to secret waterfalls, misty tea estates, and
            permit-only forest jeep trails across Kerala, Karnataka, Tamil Nadu,
            and Andhra Pradesh.
          </motion.p>

          {/* Interactive Quick Package Finder Bar */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 rounded-sm border border-[#1E3528]/14 bg-[#F7F3EB] p-4 shadow-[0_12px_30px_rgba(30,53,40,0.08)] sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#5E554B]">
                Find Your Next Trail
              </span>
              <span className="font-hand text-base leading-none text-[#B9631B]">
                Max 8 explorers
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-[#5E554B]">
                  State
                </span>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="h-11 w-full appearance-none rounded-sm border border-[#1E3528]/18 bg-white pr-9 pl-3 text-[13px] font-medium text-[#2B2B2B] transition-colors hover:border-[#1E3528]/40 focus:border-[#D97B29] focus:outline-none focus:ring-2 focus:ring-[#D97B29]/20 cursor-pointer"
                  >
                    {MAIN_STATES.map((state) => (
                      <option key={state} value={state}>
                        {state === 'All' ? 'All 4 States' : state}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#5E554B]"
                    aria-hidden="true"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-[#5E554B]">
                  Terrain Vibe
                </span>
                <div className="relative">
                  <select
                    value={selectedVibe}
                    onChange={(e) => setSelectedVibe(e.target.value)}
                    className="h-11 w-full appearance-none rounded-sm border border-[#1E3528]/18 bg-white pr-9 pl-3 text-[13px] font-medium text-[#2B2B2B] transition-colors hover:border-[#1E3528]/40 focus:border-[#D97B29] focus:outline-none focus:ring-2 focus:ring-[#D97B29]/20 cursor-pointer"
                  >
                    {TERRAIN_VIBES.map((vibe) => (
                      <option key={vibe} value={vibe}>
                        {vibe}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#5E554B]"
                    aria-hidden="true"
                  />
                </div>
              </label>
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="mt-3.5 flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#1E3528] px-5 text-[13px] font-semibold text-[#F7F3EB] transition-colors duration-200 hover:bg-[#D97B29] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EB]"
            >
              <span>Explore Secret Spots</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </motion.form>

          {/* Quiet factual unboxed summary line (zero pills, zero fake stats) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#5E554B] tabular-nums"
          >
            <span>8 Hidden Routes</span>
            <span aria-hidden="true">·</span>
            <span>4 Core States</span>
            <span aria-hidden="true">·</span>
            <span>Private 4x4 &amp; Homestays</span>
          </motion.div>
        </div>

        {/* Right Column: Overlapping 5-Photo Polaroid Collage */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 xl:col-span-7"
        >
          <HeroCollage />
        </motion.div>
      </div>
    </section>
  );
}
