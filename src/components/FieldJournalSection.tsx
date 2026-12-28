import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { JOURNAL_ARTICLES, PACKAGES } from '../data/siteData.js';
import { PolaroidImage } from './PolaroidImage';
import type { TravelPackage } from './PackagesShowcase';

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  caption: string;
  linkedPackageId: string;
  paragraphs: string[];
  pullQuote: string;
}

interface FieldJournalSectionProps {
  onOpenPackage: (pkg: TravelPackage) => void;
}

export function FieldJournalSection({
  onOpenPackage,
}: FieldJournalSectionProps) {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

  const linkedPackage = activeArticle
    ? (PACKAGES as TravelPackage[]).find(
        (p) => p.id === activeArticle.linkedPackageId
      ) || null
    : null;

  return (
    <section id="journal" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
              Field Journal
            </p>
            <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
              Dispatches from muddy trails &amp; roadside kitchens.
            </h2>
          </div>

          <p className="max-w-[36ch] text-[14px] leading-relaxed text-[#5E554B]">
            Honest field notes written after every scouting drive—never recycled
            top-ten lists.
          </p>
        </motion.div>

        {/* 3 Clipped Journal Page Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-7">
          {(JOURNAL_ARTICLES as JournalArticle[]).map((article, idx) => {
            const tilts = [-1.1, 0.9, -1.4];
            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 28, rotate: tilts[idx] }}
                whileInView={{ opacity: 1, y: 0, rotate: tilts[idx] }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  y: -6,
                  rotate: 0,
                  transition: { type: 'spring', stiffness: 280, damping: 20 },
                }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveArticle(article)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveArticle(article);
                  }
                }}
                className="group polaroid-frame polaroid-frame-hover relative flex h-full flex-col bg-[#F7F3EB] p-3 pb-6 transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ECE3D3]"
              >
                {/* Masking tape clip at top */}
                <span
                  aria-hidden="true"
                  className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-1"
                />

                <div className="bg-white p-2 pb-3 shadow-xs">
                  <PolaroidImage
                    src={article.image}
                    alt={article.alt}
                    caption={article.caption}
                    aspectClass="aspect-[16/10]"
                  />
                  <p className="mt-1.5 font-hand text-[16px] leading-none text-[#5E554B]">
                    {article.caption}
                  </p>
                </div>

                <div className="mt-4 flex flex-1 flex-col px-1.5">
                  {/* Unboxed typographic metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-[#5E554B]">
                    <span className="font-bold text-[#B9631B]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-[21px] leading-[1.24] font-semibold text-[#1E3528] transition-colors group-hover:text-[#B9631B]">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-[#5E554B]">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#1E3528]/10 pt-3.5 text-[13px] font-semibold text-[#1E3528] transition-colors group-hover:text-[#B9631B]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Read Field Guide</span>
                    <ArrowRight
                      className="ml-auto h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-[#1E3528]/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] shadow-[0_32px_64px_rgba(30,53,40,0.3)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1E3528]/12 bg-[#ECE3D3] px-5 py-4 sm:px-8">
                <div className="font-mono text-[11px] text-[#5E554B]">
                  <span className="font-bold text-[#B9631B]">
                    {activeArticle.category}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeArticle.date}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close journal article"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] text-[#1E3528] transition-colors hover:border-[#D97B29] hover:text-[#D97B29] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="journal-scroll flex-1 overflow-y-auto px-5 py-7 sm:px-10">
                <h2
                  id="journal-modal-title"
                  className="headline-balance font-serif text-[26px] leading-[1.18] font-semibold text-[#1E3528] sm:text-[32px]"
                >
                  {activeArticle.title}
                </h2>

                <div className="polaroid-frame my-6 bg-white p-2 pb-5">
                  <PolaroidImage
                    src={activeArticle.image}
                    alt={activeArticle.alt}
                    caption={activeArticle.caption}
                    aspectClass="aspect-[16/9]"
                  />
                  <p className="mt-2 px-1 text-center font-hand text-xl leading-none text-[#5E554B]">
                    {activeArticle.caption}
                  </p>
                </div>

                <div className="space-y-4 text-[15px] leading-[1.78] text-[#2B2B2B]/90">
                  {activeArticle.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <blockquote className="my-7 rounded-sm border border-[#1E3528]/12 bg-[#ECE3D3]/65 px-6 py-5 font-serif text-[19px] leading-[1.45] italic text-[#1E3528]">
                  “{activeArticle.pullQuote}”
                </blockquote>

                {/* Linked Package Card */}
                {linkedPackage && (
                  <div className="mt-8 border-t border-[#1E3528]/12 pt-6">
                    <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.12em] text-[#5E554B]">
                      Travel This Route With Us
                    </p>
                    <div className="flex flex-col gap-4 rounded-sm border border-[#1E3528]/15 bg-white p-4 sm:flex-row sm:items-center">
                      <div className="w-full shrink-0 sm:w-36">
                        <PolaroidImage
                          src={linkedPackage.image}
                          alt={linkedPackage.alt}
                          aspectClass="aspect-[4/3]"
                          compact
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-mono text-[10px] text-[#B9631B]">
                          {linkedPackage.state} · {linkedPackage.duration}
                        </p>
                        <h4 className="mt-0.5 font-serif text-[18px] font-semibold text-[#1E3528]">
                          {linkedPackage.title}
                        </h4>
                        <p className="mt-1 text-[12.5px] text-[#5E554B]">
                          From ₹{linkedPackage.price.toLocaleString('en-IN')} / person · {linkedPackage.groupCap}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const targetPkg = linkedPackage;
                          setActiveArticle(null);
                          setTimeout(() => onOpenPackage(targetPkg), 160);
                        }}
                        className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-sm bg-[#1E3528] px-4 py-2 text-[12px] font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29] cursor-pointer whitespace-nowrap"
                      >
                        View Itinerary
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
