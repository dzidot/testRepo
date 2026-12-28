import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Utensils,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';
import type { TravelPackage } from './PackagesShowcase';

interface PackageModalProps {
  pkg: TravelPackage | null;
  onClose: () => void;
  onRequestPackage: (pkg: TravelPackage) => void;
}

export function PackageModal({
  pkg,
  onClose,
  onRequestPackage,
}: PackageModalProps) {
  const [openDay, setOpenDay] = useState<number>(1);

  useEffect(() => {
    setOpenDay(1);
  }, [pkg?.id]);

  useEffect(() => {
    if (!pkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pkg, onClose]);

  const whatsappMessage = pkg
    ? encodeURIComponent(
        `Hi Wander Bliss! I'd like details and available dates for "${pkg.title}" (${pkg.duration}, ${pkg.state}).`
      )
    : '';

  return (
    <AnimatePresence>
      {pkg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1E3528]/60 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] shadow-[0_32px_64px_rgba(30,53,40,0.3)]"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1E3528]/12 bg-[#ECE3D3]/90 px-5 py-4 sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-[#5E554B] tabular-nums">
                  <span className="font-bold text-[#B9631B]">{pkg.state}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.coords}</span>
                  <span aria-hidden="true">·</span>
                  <span>Elev. {pkg.elevation}</span>
                </div>
                <h2
                  id="package-modal-title"
                  className="mt-1 font-serif text-[22px] leading-tight font-semibold text-[#1E3528] sm:text-[26px]"
                >
                  {pkg.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close itinerary details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] text-[#1E3528] transition-colors hover:border-[#D97B29] hover:text-[#D97B29] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="journal-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Top split: Polaroid snapshot + Quick Facts */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="polaroid-frame -rotate-1 bg-white p-2 pb-5">
                    <PolaroidImage
                      src={pkg.image}
                      alt={pkg.alt}
                      caption={pkg.caption}
                      coords={pkg.coords}
                      aspectClass="aspect-[4/3]"
                    />
                    <p className="mt-2 px-1 text-center font-hand text-xl leading-none text-[#2B2B2B]">
                      {pkg.caption}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <p className="text-[14px] leading-[1.68] text-[#2B2B2B]/90">
                      {pkg.summary}
                    </p>

                    <p className="mt-3 rounded-xs bg-[#D97B29]/12 px-3 py-2 text-[12px] text-[#7A4111]">
                      <span className="font-semibold text-[#9E5212]">
                        Why others skip it:
                      </span>{' '}
                      {pkg.whySkip}
                    </p>
                  </div>

                  {/* Quick Facts Box */}
                  <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#1E3528]/12 pt-4 text-[12px] sm:grid-cols-3">
                    <div>
                      <dt className="font-mono text-[10px] text-[#5E554B]">
                        Best Season
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1E3528]">
                        {pkg.quickFacts.bestSeason}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] text-[#5E554B]">
                        Duration &amp; Cap
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1E3528] tabular-nums">
                        {pkg.duration} · {pkg.groupCap}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] text-[#5E554B]">
                        Difficulty
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#1E3528]">
                        {pkg.quickFacts.difficulty}
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="font-mono text-[10px] text-[#5E554B]">
                        Ideal Stay
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#2B2B2B]">
                        {pkg.quickFacts.idealStay}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] text-[#5E554B]">
                        Nearest Airport / Rail
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#2B2B2B]">
                        {pkg.quickFacts.nearestHub}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Day-by-Day Itinerary Accordion */}
              <div className="mt-8 border-t border-[#1E3528]/12 pt-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-serif text-[21px] font-semibold text-[#1E3528]">
                    <MapPin className="h-4 w-4 text-[#D97B29]" aria-hidden="true" />
                    Day-by-Day Itinerary
                  </h3>
                  <span className="font-mono text-[11px] text-[#5E554B]">
                    {pkg.itinerary.length} field days
                  </span>
                </div>

                <div className="divide-y divide-[#1E3528]/12 border-y border-[#1E3528]/12">
                  {pkg.itinerary.map((step) => {
                    const isOpen = openDay === step.day;
                    return (
                      <div key={step.day} className="bg-transparent">
                        <button
                          type="button"
                          onClick={() => setOpenDay(isOpen ? 0 : step.day)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:text-[#B9631B] cursor-pointer"
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="shrink-0 font-mono text-[12px] font-bold text-[#B9631B] tabular-nums">
                              Day 0{step.day}
                            </span>
                            <span className="font-serif text-[17px] font-semibold text-[#1E3528]">
                              {step.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#5E554B] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#D97B29]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 pl-0 text-[14px] leading-[1.68] text-[#2B2B2B]/85 sm:pl-[62px]">
                                {step.detail}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* What to Eat & Local Tips + Inclusions/Exclusions */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-sm bg-[#ECE3D3]/65 p-5">
                  <h4 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-[#1E3528]">
                    <Utensils className="h-4 w-4 text-[#D97B29]" aria-hidden="true" />
                    What to Eat &amp; Local Tips
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.55] text-[#2B2B2B]/88">
                    {pkg.eatAndTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97B29]" aria-hidden="true" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="rounded-sm border border-[#1E3528]/12 bg-white/75 p-4">
                    <h4 className="font-serif text-[16px] font-semibold text-[#1E3528]">
                      Included in Expedition
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#2B2B2B]/88">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3528]" aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-sm border border-[#1E3528]/10 bg-white/45 p-4">
                    <h4 className="font-serif text-[16px] font-semibold text-[#5E554B]">
                      Not Included
                    </h4>
                    <ul className="mt-2 space-y-1 text-[12px] text-[#5E554B]">
                      {pkg.exclusions.map((exc) => (
                        <li key={exc}>— {exc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Booking Bar */}
            <div className="flex flex-col gap-3 border-t border-[#1E3528]/14 bg-[#ECE3D3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <span className="block font-mono text-[10px] text-[#5E554B]">
                  Small-group tariff (twin sharing)
                </span>
                <span className="font-serif text-[22px] font-bold text-[#1E3528] tabular-nums">
                  ₹{pkg.price.toLocaleString('en-IN')}
                  <span className="ml-1.5 font-sans text-[12px] font-normal text-[#5E554B]">
                    / person
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#1E3528]/25 bg-white px-4 py-2 text-[13px] font-semibold text-[#1E3528] transition-colors hover:border-[#D97B29] hover:text-[#B9631B] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Inquiry
                </a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onRequestPackage(pkg)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#1E3528] px-5 py-2 text-[13px] font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29] whitespace-nowrap cursor-pointer"
                >
                  Request This Package
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
