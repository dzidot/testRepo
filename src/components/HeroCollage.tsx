import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { HERO_POLAROIDS } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';

/**
 * Interactive 5-photo overlapping Polaroid Collage echoing the linen scrapbook moodboard.
 * Hovering or clicking any polaroid smoothly raises it to the front, straightens its tilt,
 * and reveals its secret field-journal coordinate stamp.
 */
export function HeroCollage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const focusedId = activeId ?? hoveredId;
  const focusedItem = HERO_POLAROIDS.find((p) => p.id === focusedId) || null;

  return (
    <div
      className="relative mx-auto w-full max-w-[600px] lg:max-w-none"
      onMouseLeave={() => setHoveredId(null)}
    >
      {/* Subtle tape accent / pinned canvas corner feel */}
      <div
        className="relative aspect-[4/3.4] w-full sm:aspect-[4/3.15]"
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveId(null);
        }}
      >
        {HERO_POLAROIDS.map((item, idx) => {
          const isFocused = focusedId === item.id;
          const isDimmed = Boolean(focusedId && focusedId !== item.id);

          return (
            <motion.button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              onClick={(e) => {
                e.stopPropagation();
                setActiveId((prev) => (prev === item.id ? null : item.id));
              }}
              aria-label={`Inspect ${item.title}, ${item.state}`}
              initial={{ opacity: 0, scale: 0.9, y: 24, rotate: item.tilt * 1.4 }}
              animate={{
                opacity: isDimmed ? 0.88 : 1,
                scale: isFocused ? 1.07 : 1,
                rotate: isFocused ? 0 : item.tilt,
                y: isFocused ? -8 : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 22,
                opacity: { duration: 0.4, delay: idx * 0.08 },
              }}
              style={{ zIndex: isFocused ? 40 : 10 + idx }}
              className={`group polaroid-frame absolute ${item.positionClass} cursor-pointer bg-white p-1.5 pb-5 text-left transition-shadow duration-300 sm:p-2 sm:pb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] ${
                isFocused
                  ? 'shadow-[0_24px_48px_rgba(30,53,40,0.28)]'
                  : 'shadow-[0_10px_25px_rgba(30,53,40,0.16)]'
              }`}
            >
              {/* Gentle ambient float wrapper only when not focused */}
              <motion.div
                animate={
                  isFocused
                    ? { y: 0 }
                    : { y: [0, item.floatOffset, 0] }
                }
                transition={{
                  duration: item.floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.35,
                }}
              >
                <PolaroidImage
                  src={item.image}
                  alt={item.alt}
                  caption={item.caption}
                  coords={item.coords}
                  aspectClass={item.aspectClass}
                />

                {/* Minimal polaroid caption strip */}
                <div className="mt-1.5 flex items-baseline justify-between gap-2 px-0.5 sm:mt-2">
                  <span className="truncate font-hand text-[14px] leading-none font-semibold text-[#2B2B2B] sm:text-[17px]">
                    {item.title}
                  </span>
                  <span className="hidden shrink-0 font-mono text-[9px] text-[#665C52] sm:inline tabular-nums">
                    {item.elevation}
                  </span>
                </div>
              </motion.div>

              {/* Secret location stamp on active/hover */}
              <AnimatePresence>
                {isFocused && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: -3 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none absolute -top-3 -right-2 rounded-xs border border-[#D97B29]/70 bg-[#F7F3EB]/96 px-2.5 py-1 shadow-md sm:-right-4"
                  >
                    <p className="font-mono text-[9px] font-bold tracking-[0.08em] text-[#B9631B] sm:text-[10px]">
                      {item.state}
                    </p>
                    <p className="font-mono text-[8px] text-[#5E554B] sm:text-[9px] tabular-nums">
                      {item.coords}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Field-Stamp Caption Readout underneath collage */}
      <div className="mt-3 flex min-h-[36px] items-center justify-between gap-4 border-t border-[#1E3528]/12 pt-2.5 px-1">
        <AnimatePresence mode="wait">
          {focusedItem ? (
            <motion.div
              key={focusedItem.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#2B2B2B]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D97B29]" aria-hidden="true" />
              <span className="font-semibold">{focusedItem.title}</span>
              <span className="text-[#665C52]" aria-hidden="true">·</span>
              <span className="font-hand text-base leading-none text-[#5E554B]">
                {focusedItem.caption}
              </span>
            </motion.div>
          ) : (
            <motion.p
              key="default-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-[11px] text-[#5E554B]"
            >
              Hover or tap any polaroid to inspect coordinates
            </motion.p>
          )}
        </AnimatePresence>

        <span className="shrink-0 font-mono text-[11px] text-[#5E554B] tabular-nums">
          {focusedItem ? focusedItem.elevation : '5 field plates'}
        </span>
      </div>
    </div>
  );
}
