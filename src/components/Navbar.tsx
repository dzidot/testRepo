import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData.js';
import { CompassMark } from './CompassMark';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#1E3528]/10 bg-[#F7F3EB]/92 backdrop-blur-md shadow-[0_4px_20px_rgba(30,53,40,0.06)]'
            : 'border-b border-[#1E3528]/8 bg-[#ECE3D3]/88 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8 lg:px-10">
          {/* Zone 1: Brand mark & single-line wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group flex shrink-0 items-center gap-2.5 text-[#1E3528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECE3D3] rounded-sm"
          >
            <CompassMark className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-serif text-[21px] font-bold tracking-tight whitespace-nowrap">
              Wander Bliss
            </span>
          </a>

          {/* Zone 2: 6 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="group relative shrink-0 py-1 text-[13px] font-medium text-[#2B2B2B]/85 transition-colors hover:text-[#1E3528] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] rounded-sm"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#D97B29] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setMobileOpen(false);
                onNavigate('#custom-trip');
              }}
              className="hidden shrink-0 items-center justify-center rounded-sm bg-[#1E3528] px-5 py-2.5 text-[13px] font-semibold text-[#F7F3EB] transition-colors duration-200 hover:bg-[#D97B29] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECE3D3] sm:inline-flex"
            >
              Plan My Trip
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#1E3528]/15 bg-[#F7F3EB]/80 text-[#1E3528] transition-colors hover:border-[#D97B29] hover:text-[#D97B29] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#1E3528]/45 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="absolute top-0 right-0 flex h-full w-[min(320px,86vw)] flex-col justify-between border-l border-[#1E3528]/12 bg-[#F7F3EB] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1E3528]/10 pb-5">
                  <div className="flex items-center gap-2 text-[#1E3528]">
                    <CompassMark className="h-6 w-6" />
                    <span className="font-serif text-xl font-bold tracking-tight">Wander Bliss</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#2B2B2B] hover:bg-[#ECE3D3] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                      className="flex min-h-[48px] items-center justify-between border-b border-[#1E3528]/8 py-3 font-serif text-lg font-medium text-[#1E3528] transition-colors hover:text-[#D97B29]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#665C52]">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#1E3528]/10 pt-5">
                <p className="font-hand text-xl text-[#5E554B]">
                  Small-group journeys across four southern states.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate('#custom-trip');
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#1E3528] px-5 py-3 text-sm font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29] cursor-pointer"
                >
                  Plan My Trip
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
