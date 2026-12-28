import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData.js';

export function AboutAndNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Founder Story Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-sm border border-[#1E3528]/12 bg-[#F7F3EB] p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
                About Wander Bliss
              </p>
              <h2 className="headline-balance mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] leading-[1.16] font-semibold text-[#1E3528]">
                Built to keep South India’s quietest roads quiet.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#2B2B2B]/88">
                Wander Bliss began in 2019 out of a worn-out glovebox notebook
                kept between Kochi and Bengaluru—pins for tiny pepper-drying
                yards, colonial dam walls without parking lots, and homestay
                families who refused to sell out to concrete resorts.
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#2B2B2B]/88">
                Today we run small-group expeditions capped at eight travelers,
                pairing responsible access with regional naturalists so every
                hidden valley stays welcoming for decades to come.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[#1E3528]/12 pt-5">
              <div>
                <p className="font-hand text-[28px] leading-none font-semibold text-[#1E3528]">
                  Salim Mukkanniyil &amp; Jalal Mukkanniyil
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#5E554B]">
                  Co-founders · {CONTACT_INFO.baseCity}
                </p>
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="font-mono text-[12px] font-bold text-[#1E3528] underline decoration-[#D97B29] decoration-2 underline-offset-4 transition-colors hover:text-[#B9631B]"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </motion.div>

          {/* Secret Spot Dispatch Newsletter Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between rounded-sm bg-[#1E3528] p-7 text-[#F7F3EB] sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#E8A15E]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Secret Spot Dispatch</span>
              </div>
              <h3 className="headline-balance mt-3 font-serif text-[26px] leading-[1.2] font-semibold text-white">
                One hidden South Indian trail, once a month—never spam.
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#ECE3D3]/85">
                Coordinates for a quiet detour, a seasonal road note, and early
                notice when our 6-seat permit departures open.
              </p>
            </div>

            <div className="mt-7">
              {status !== 'success' ? (
                <form onSubmit={handleSubscribe} noValidate className="space-y-3">
                  <label className="block">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="your.name@email.com"
                      className="h-12 w-full rounded-sm border border-[#F7F3EB]/25 bg-[#F7F3EB]/10 px-4 text-[14px] text-white placeholder:text-[#ECE3D3]/60 focus:border-[#D97B29] focus:bg-[#F7F3EB]/15 focus:outline-none"
                    />
                  </label>
                  {status === 'error' && (
                    <p role="alert" className="text-[12px] text-[#F5B073]">
                      Please enter a valid email address.
                    </p>
                  )}
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#D97B29] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#E58A3A] cursor-pointer"
                  >
                    <span>Join Monthly Dispatch</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-sm border border-[#E8A15E]/40 bg-[#2C4A39] p-4"
                >
                  <div className="flex items-center gap-2.5 text-[#F5B073]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-serif text-[17px] font-semibold text-white">
                      You’re on the dispatch list.
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#ECE3D3]/85">
                    Look out for our next field letter sent to {email}.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
