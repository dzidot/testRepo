import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, RotateCcw, Users } from 'lucide-react';
import { MAIN_STATES, PACKAGES, TERRAIN_VIBES } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';

export interface TravelPackage {
  id: string;
  title: string;
  state: string;
  vibes: string[];
  image: string;
  alt: string;
  coords: string;
  elevation: string;
  whySkip: string;
  duration: string;
  daysCount: number;
  groupCap: string;
  price: number;
  caption: string;
  tilt: number;
  summary: string;
  quickFacts: {
    state: string;
    bestSeason: string;
    idealStay: string;
    nearestHub: string;
    difficulty: string;
  };
  itinerary: { day: number; title: string; detail: string }[];
  eatAndTips: string[];
  inclusions: string[];
  exclusions: string[];
}

interface PackagesShowcaseProps {
  selectedState: string;
  selectedVibe: string;
  onChangeState: (state: string) => void;
  onChangeVibe: (vibe: string) => void;
  onOpenPackage: (pkg: TravelPackage) => void;
}

export function PackagesShowcase({
  selectedState,
  selectedVibe,
  onChangeState,
  onChangeVibe,
  onOpenPackage,
}: PackagesShowcaseProps) {
  const filteredPackages = (PACKAGES as TravelPackage[]).filter((pkg) => {
    const matchState = selectedState === 'All' || pkg.state === selectedState;
    const matchVibe =
      selectedVibe === 'All Vibes' || pkg.vibes.includes(selectedVibe);
    return matchState && matchVibe;
  });

  const hasActiveFilter = selectedState !== 'All' || selectedVibe !== 'All Vibes';

  return (
    <section id="packages" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
              Signature Hidden Packages
            </p>
            <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
              Eight small-group routes built for quiet trails.
            </h2>
          </div>

          <p className="font-mono text-[12px] text-[#5E554B] tabular-nums">
            Showing {filteredPackages.length} of {PACKAGES.length} expeditions
          </p>
        </motion.div>

        {/* Dual Filter Bar (Functional interactive button controls) */}
        <div className="mb-10 flex flex-col gap-4 rounded-sm border border-[#1E3528]/12 bg-[#F7F3EB] p-4 sm:p-5">
          {/* State Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#5E554B]">
              State:
            </span>
            {MAIN_STATES.map((state) => {
              const active = selectedState === state;
              return (
                <motion.button
                  key={state}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onChangeState(state)}
                  className={`relative rounded-sm px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] ${
                    active
                      ? 'bg-[#1E3528] text-[#F7F3EB]'
                      : 'bg-transparent text-[#2B2B2B]/80 hover:bg-[#ECE3D3] hover:text-[#1E3528]'
                  }`}
                >
                  {state}
                </motion.button>
              );
            })}
          </div>

          <div className="h-px w-full bg-[#1E3528]/10" />

          {/* Terrain Vibe Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#5E554B]">
                Vibe:
              </span>
              {TERRAIN_VIBES.map((vibe) => {
                const active = selectedVibe === vibe;
                return (
                  <motion.button
                    key={vibe}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onChangeVibe(vibe)}
                    className={`rounded-sm border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] ${
                      active
                        ? 'border-[#D97B29] bg-[#D97B29] text-white'
                        : 'border-[#1E3528]/16 bg-white/75 text-[#2B2B2B]/85 hover:border-[#D97B29]/60 hover:text-[#1E3528]'
                    }`}
                  >
                    {vibe}
                  </motion.button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onChangeState('All');
                  onChangeVibe('All Vibes');
                }}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#B9631B] transition-colors hover:text-[#1E3528] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Animated Package Polaroid Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg, idx) => (
              <motion.article
                key={pkg.id}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.96, rotate: pkg.tilt }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: pkg.tilt }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                whileHover={{
                  y: -6,
                  rotate: 0,
                  transition: { type: 'spring', stiffness: 280, damping: 20 },
                }}
                transition={{
                  layout: { type: 'spring', stiffness: 280, damping: 28 },
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                }}
                onClick={() => onOpenPackage(pkg)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenPackage(pkg);
                  }
                }}
                className="group polaroid-frame polaroid-frame-hover relative flex h-full flex-col bg-white p-2.5 pb-5 transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ECE3D3]"
              >
                <PolaroidImage
                  src={pkg.image}
                  alt={pkg.alt}
                  caption={pkg.caption}
                  coords={pkg.coords}
                  aspectClass="aspect-[4/3]"
                />

                {/* Coordinates & elevation line (unboxed Courier Prime) */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1 font-mono text-[10px] tracking-[0.04em] text-[#5E554B] tabular-nums">
                  <span>{pkg.coords}</span>
                  <span>Elev. {pkg.elevation}</span>
                </div>

                {/* Title & State */}
                <div className="mt-2 flex flex-1 flex-col px-1">
                  <p className="text-[11px] font-semibold tracking-[0.03em] text-[#B9631B]">
                    {pkg.state}
                    <span className="mx-1.5 text-[#7A7065]" aria-hidden="true">·</span>
                    <span className="font-normal text-[#5E554B]">{pkg.vibes[0]}</span>
                  </p>

                  <h3 className="mt-1 font-serif text-[20px] leading-[1.22] font-semibold text-[#1E3528] transition-colors group-hover:text-[#B9631B]">
                    {pkg.title}
                  </h3>

                  {/* "Why Others Skip It" amber editorial note */}
                  <p className="mt-2.5 rounded-xs bg-[#D97B29]/10 px-2.5 py-1.5 text-[12px] leading-[1.45] text-[#7A4111]">
                    <span className="font-semibold text-[#9E5212]">
                      Why others skip it:
                    </span>{' '}
                    {pkg.whySkip}
                  </p>

                  {/* Duration & Group Cap metadata */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5E554B]">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#1E3528]/70" aria-hidden="true" />
                      {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="h-3.5 w-3.5 text-[#1E3528]/70" aria-hidden="true" />
                      {pkg.groupCap}
                    </span>
                  </div>

                  {/* Price & Action Footer */}
                  <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#1E3528]/10 pt-3">
                    <div>
                      <span className="block font-mono text-[10px] text-[#5E554B]">
                        Starting from
                      </span>
                      <span className="font-serif text-[19px] font-bold text-[#1E3528] tabular-nums">
                        ₹{pkg.price.toLocaleString('en-IN')}
                        <span className="ml-1 font-sans text-[11px] font-normal text-[#5E554B]">
                          / person
                        </span>
                      </span>
                    </div>

                    <motion.span
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#1E3528] px-3 py-2 text-[12px] font-semibold text-[#F7F3EB] transition-colors duration-200 group-hover:bg-[#D97B29] whitespace-nowrap"
                    >
                      View Itinerary
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty filter state */}
        {filteredPackages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-sm border border-[#1E3528]/14 bg-[#F7F3EB] px-6 py-12 text-center"
          >
            <p className="font-hand text-3xl text-[#1E3528]">
              No trails match that exact combo yet.
            </p>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#5E554B]">
              Try switching the terrain vibe or state filter—or ask us to build a
              custom offbeat route combining both.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeState('All');
                onChangeVibe('All Vibes');
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#1E3528] px-5 py-2.5 text-[13px] font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Show All 8 Expeditions
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
