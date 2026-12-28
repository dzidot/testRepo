import { motion } from 'framer-motion';
import { TRAVELER_STORIES } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';

export function TravelerStories() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
            Traveler Stories
          </p>
          <h2 className="headline-balance mx-auto mt-2 max-w-2xl font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
            Postcards from explorers who skipped the crowds.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-8">
          {TRAVELER_STORIES.map((story, idx) => (
            <motion.figure
              key={story.id}
              initial={{ opacity: 0, y: 28, rotate: story.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: story.tilt }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -6,
                rotate: 0,
                transition: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group polaroid-frame polaroid-frame-hover relative flex h-full flex-col bg-white p-2.5 pb-6 transition-shadow duration-300"
            >
              <span
                aria-hidden="true"
                className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2"
              />

              <PolaroidImage
                src={story.image}
                alt={story.alt}
                caption={story.caption}
                aspectClass="aspect-[4/3]"
              />

              <p className="mt-3 px-1.5 font-hand text-[22px] leading-snug text-[#B9631B]">
                “{story.caption}”
              </p>

              <blockquote className="mt-2 flex-1 px-1.5 text-[13.5px] leading-[1.64] text-[#2B2B2B]/88">
                {story.quote}
              </blockquote>

              <figcaption className="mt-4 border-t border-[#1E3528]/10 px-1.5 pt-3">
                <p className="font-serif text-[16px] font-semibold text-[#1E3528]">
                  {story.name}
                </p>
                <p className="font-mono text-[10.5px] text-[#5E554B]">
                  {story.role}
                </p>
                <p className="mt-1 text-[11.5px] font-medium text-[#B9631B]">
                  {story.trip}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
