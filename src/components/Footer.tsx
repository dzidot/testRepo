import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Mail, Phone, X, Youtube } from 'lucide-react';
import { CONTACT_INFO, LEGAL_DOCS, NAV_LINKS } from '../data/siteData.js';
import { CompassMark } from './CompassMark';

type LegalKey = keyof typeof LEGAL_DOCS;

interface FooterProps {
  onNavigate: (href: string) => void;
  onSelectState: (state: string) => void;
}

export function Footer({ onNavigate, onSelectState }: FooterProps) {
  const [legalDocKey, setLegalDocKey] = useState<LegalKey | null>(null);

  useEffect(() => {
    if (!legalDocKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDocKey(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [legalDocKey]);

  const activeDoc = legalDocKey ? LEGAL_DOCS[legalDocKey] : null;

  return (
    <>
      <footer className="mt-8 bg-[#1E3528] text-[#ECE3D3]">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-10 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[#ECE3D3]/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand Summary */}
            <div>
              <div className="flex items-center gap-2.5 text-[#F7F3EB]">
                <CompassMark className="h-7 w-7" />
                <span className="font-serif text-[22px] font-bold tracking-tight">
                  Wander Bliss
                </span>
              </div>
              <p className="mt-4 text-[13.5px] leading-[1.68] text-[#ECE3D3]/80">
                Boutique small-group journeys across South India’s quietest
                forests, misty tea ridges, and red-rock canyons.
              </p>
              <p className="mt-3 font-hand text-[20px] text-[#E8A15E]">
                Leave only light bootprints.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E8A15E]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="text-[#ECE3D3]/85 transition-colors hover:text-[#E8A15E]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Destinations by State */}
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E8A15E]">
                Destinations
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {['Kerala', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh'].map(
                  (st) => (
                    <li key={st}>
                      <button
                        type="button"
                        onClick={() => onSelectState(st)}
                        className="text-[#ECE3D3]/85 transition-colors hover:text-[#E8A15E] cursor-pointer"
                      >
                        {st} Offbeat Trails
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Column 4: Contact & Collaborations */}
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E8A15E]">
                Contact &amp; Collaborations
              </h3>
              <div className="mt-4 space-y-3 text-[13.5px] text-[#ECE3D3]/85">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#E8A15E]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E8A15E]" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#E8A15E] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E8A15E]" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
                <p className="text-[12.5px] text-[#ECE3D3]/70">
                  {CONTACT_INFO.baseCity}
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Wander Bliss on Instagram"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#ECE3D3]/20 text-[#ECE3D3] transition-colors hover:border-[#E8A15E] hover:text-[#E8A15E]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={CONTACT_INFO.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Wander Bliss on YouTube"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#ECE3D3]/20 text-[#ECE3D3] transition-colors hover:border-[#E8A15E] hover:text-[#E8A15E]"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    aria-label="Email Wander Bliss"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#ECE3D3]/20 text-[#ECE3D3] transition-colors hover:border-[#E8A15E] hover:text-[#E8A15E]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[12px] text-[#ECE3D3]/70 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Wander Bliss Expeditions. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => setLegalDocKey('privacy')}
                className="transition-colors hover:text-[#E8A15E] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('terms')}
                className="transition-colors hover:text-[#E8A15E] cursor-pointer"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('pledge')}
                className="transition-colors hover:text-[#E8A15E] cursor-pointer"
              >
                Responsible Tourism Pledge
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      <AnimatePresence>
        {activeDoc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalDocKey(null)}
              className="absolute inset-0 bg-[#1E3528]/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-hidden rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1E3528]/12 bg-[#ECE3D3] px-6 py-4">
                <div>
                  <h3
                    id="legal-modal-title"
                    className="font-serif text-[22px] font-semibold text-[#1E3528]"
                  >
                    {activeDoc.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#5E554B]">
                    {activeDoc.updated}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalDocKey(null)}
                  aria-label="Close policy dialog"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB] text-[#1E3528] hover:border-[#D97B29] hover:text-[#D97B29] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="journal-scroll max-h-[65vh] space-y-5 overflow-y-auto px-6 py-6">
                {activeDoc.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="font-serif text-[17px] font-semibold text-[#1E3528]">
                      {section.heading}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.68] text-[#2B2B2B]/85">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
