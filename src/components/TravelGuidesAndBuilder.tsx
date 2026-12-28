import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  Calendar,
  Check,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  BUDGET_TIERS,
  CONTACT_INFO,
  PACKING_LISTS,
  RESPONSIBLE_RULES,
  SEASON_MATRIX,
} from '../data/siteData.js';

export interface TripPrefill {
  states: string[];
  vibe?: string;
  notes?: string;
  timestamp: number;
}

interface TravelGuidesAndBuilderProps {
  tripPrefill: TripPrefill | null;
}

const GUIDE_TABS = [
  { id: 'season', label: 'Best Time to Visit', icon: Calendar },
  { id: 'budget', label: 'Budget Guide', icon: Wallet },
  { id: 'packing', label: 'Packing Lists', icon: Backpack },
  { id: 'etiquette', label: 'Responsible Travel', icon: ShieldCheck },
] as const;

type GuideTabId = (typeof GUIDE_TABS)[number]['id'];

const SELECTABLE_STATES = [
  'Kerala',
  'Karnataka',
  'Tamil Nadu',
  'Andhra Pradesh',
  'Telangana',
  'Puducherry',
];

const TRIP_VIBES = [
  'Forest Jeep Trails',
  'Hidden Cascades',
  'Misty Plantations',
  'Quiet Reservoirs',
  'Mix of Everything',
];

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const DURATION_OPTIONS = [
  { label: '3 Days', value: 3 },
  { label: '4–5 Days', value: 5 },
  { label: '6–7 Days', value: 7 },
  { label: '8+ Days', value: 9 },
];

export function TravelGuidesAndBuilder({
  tripPrefill,
}: TravelGuidesAndBuilderProps) {
  const [activeTab, setActiveTab] = useState<GuideTabId>('season');

  // 3-Step Custom Trip Builder state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [states, setStates] = useState<string[]>(['Kerala']);
  const [vibe, setVibe] = useState<string>('Misty Plantations');
  const [month, setMonth] = useState<string>('Nov');
  const [duration, setDuration] = useState<number>(4);
  const [groupSize, setGroupSize] = useState<number>(4);
  const [pace, setPace] = useState<'Slow & Serene' | 'Rugged Adventure'>(
    'Slow & Serene'
  );
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Sync incoming prefill from package modals or secondary region links
  useEffect(() => {
    if (!tripPrefill) return;
    if (tripPrefill.states.length > 0) setStates(tripPrefill.states);
    if (tripPrefill.vibe) setVibe(tripPrefill.vibe);
    if (tripPrefill.notes) setNotes(tripPrefill.notes);
    setSubmitted(false);
    setError(null);
    setStep(1);
  }, [tripPrefill]);

  const toggleState = (st: string) => {
    setStates((prev) =>
      prev.includes(st) ? prev.filter((item) => item !== st) : [...prev, st]
    );
  };

  const handleNext = () => {
    if (step === 1 && states.length === 0) {
      setError('Select at least one southern state or region to continue.');
      return;
    }
    setError(null);
    setStep((prev) => (prev === 1 ? 2 : 3));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so our planners know who to address.');
      return;
    }
    const cleanContact = contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isValidPhone = /^[+\d][\d\s-]{7,15}$/.test(cleanContact);
    if (!isValidEmail && !isValidPhone) {
      setError('Please share a valid email address or phone number.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Wander Bliss! I just submitted a custom trip request:\n• Name: ${name}\n• Contact: ${contact}\n• States: ${states.join(', ')}\n• Vibe: ${vibe}\n• Month: ${month} (${duration} days)\n• Group: ${groupSize} travelers · Pace: ${pace}${notes ? `\n• Notes: ${notes}` : ''}`
  );

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* PART 1: Travel Planning Resources Tabs */}
        <div id="guides" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mb-8 max-w-2xl"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
              Travel Guides
            </p>
            <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
              Practical field notes before you pack.
            </h2>
          </motion.div>

          {/* Interactive Tab Strip */}
          <div
            role="tablist"
            aria-label="Travel planning guides"
            className="mb-6 flex flex-wrap gap-2 border-b border-[#1E3528]/14 pb-3"
          >
            {GUIDE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97B29] ${
                    isActive
                      ? 'bg-[#1E3528] text-[#F7F3EB]'
                      : 'bg-[#F7F3EB] text-[#2B2B2B]/80 hover:bg-white hover:text-[#1E3528]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Animated Tab Content Panel */}
          <div className="min-h-[260px] rounded-sm border border-[#1E3528]/12 bg-[#F7F3EB] p-5 sm:p-7">
            <AnimatePresence mode="wait">
              {activeTab === 'season' && (
                <motion.div
                  key="season"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-x-auto"
                >
                  <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[#1E3528]/15 font-mono text-[11px] text-[#5E554B]">
                        <th className="py-3 pr-4 font-bold">Region</th>
                        <th className="py-3 pr-4 font-bold">Peak Window</th>
                        <th className="py-3 pr-4 font-bold">Monsoon</th>
                        <th className="py-3 pr-4 font-bold">Summer</th>
                        <th className="py-3 font-bold">Ideal For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E3528]/10">
                      {SEASON_MATRIX.map((row) => (
                        <tr key={row.state} className="align-top">
                          <td className="py-3.5 pr-4 font-serif text-[15px] font-semibold text-[#1E3528]">
                            {row.state}
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-[12px] font-bold text-[#B9631B] tabular-nums">
                            {row.peak}
                          </td>
                          <td className="py-3.5 pr-4 text-[#5E554B]">
                            {row.monsoon}
                          </td>
                          <td className="py-3.5 pr-4 text-[#5E554B]">
                            {row.summer}
                          </td>
                          <td className="py-3.5 text-[#2B2B2B]/90">
                            {row.idealFor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}

              {activeTab === 'budget' && (
                <motion.div
                  key="budget"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-5 md:grid-cols-3"
                >
                  {BUDGET_TIERS.map((item, idx) => (
                    <div
                      key={item.tier}
                      className={`flex flex-col justify-between rounded-sm p-5 ${
                        idx === 1
                          ? 'border border-[#D97B29]/55 bg-white shadow-sm'
                          : 'border border-[#1E3528]/12 bg-[#ECE3D3]/45'
                      }`}
                    >
                      <div>
                        <p className="font-mono text-[11px] font-bold text-[#B9631B] tabular-nums">
                          {item.range}
                        </p>
                        <h3 className="mt-1.5 font-serif text-[19px] font-semibold text-[#1E3528]">
                          {item.tier}
                        </h3>
                        <dl className="mt-4 space-y-2.5 text-[13px] text-[#2B2B2B]/88">
                          <div>
                            <dt className="font-mono text-[10px] text-[#5E554B]">Stays</dt>
                            <dd>{item.stays}</dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] text-[#5E554B]">Transport</dt>
                            <dd>{item.transport}</dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] text-[#5E554B]">Meals</dt>
                            <dd>{item.meals}</dd>
                          </div>
                        </dl>
                      </div>
                      <p className="mt-4 border-t border-[#1E3528]/10 pt-3 font-hand text-[19px] leading-tight text-[#5E554B]">
                        Best for: {item.bestFor}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'packing' && (
                <motion.div
                  key="packing"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-3"
                >
                  {PACKING_LISTS.map((group) => (
                    <div key={group.terrain}>
                      <h3 className="border-b border-[#1E3528]/14 pb-2 font-serif text-[18px] font-semibold text-[#1E3528]">
                        {group.terrain}
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.55] text-[#2B2B2B]/90">
                        {group.items.map((entry) => (
                          <li key={entry} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D97B29]"
                              aria-hidden="true"
                            />
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'etiquette' && (
                <motion.div
                  key="etiquette"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                  {RESPONSIBLE_RULES.map((rule, idx) => (
                    <div key={rule.title} className="flex gap-4">
                      <span className="shrink-0 font-mono text-[13px] font-bold text-[#B9631B] tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-[18px] font-semibold text-[#1E3528]">
                          {rule.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5E554B]">
                          {rule.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* PART 2: Interactive 3-Step Custom Trip Builder */}
        <div
          id="custom-trip"
          className="mt-16 scroll-mt-24 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12 lg:items-start"
        >
          {/* Left editorial pitch */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B9631B]">
              Custom Trip Builder
            </p>
            <h2 className="headline-balance mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1E3528]">
              Sketch your route. We’ll handle the permits &amp; bungalows.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.68] text-[#2B2B2B]/85">
              Tell us which southern states, terrain vibes, and pace sound right.
              Within 24 hours, one of our Kochi or Bengaluru trip planners replies
              with a hand-drawn route map and transparent pricing.
            </p>

            {/* Step Progress Tracker */}
            <div className="mt-8 space-y-3 border-t border-[#1E3528]/14 pt-6">
              {[
                { num: 1, title: 'States & Terrain Vibe' },
                { num: 2, title: 'Dates, Duration & Pace' },
                { num: 3, title: 'Your Details & Route Notes' },
              ].map((s) => {
                const isDone = submitted || step > s.num;
                const isCurrent = !submitted && step === s.num;
                return (
                  <div
                    key={s.num}
                    className={`flex items-center gap-3 text-[13.5px] ${
                      isCurrent
                        ? 'font-semibold text-[#1E3528]'
                        : isDone
                        ? 'text-[#1E3528]/75'
                        : 'text-[#665C52]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums transition-colors ${
                        isDone
                          ? 'bg-[#1E3528] text-[#F7F3EB]'
                          : isCurrent
                          ? 'bg-[#D97B29] text-white'
                          : 'border border-[#1E3528]/25 bg-transparent text-[#5E554B]'
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" /> : `0${s.num}`}
                    </span>
                    <span>{s.title}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right interactive workbook card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="polaroid-frame rounded-sm border border-[#1E3528]/14 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6 flex items-center justify-between border-b border-[#1E3528]/10 pb-3.5">
                  <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#5E554B] tabular-nums">
                    Step 0{step} of 03
                  </span>
                  <span className="font-hand text-xl leading-none text-[#B9631B]">
                    Zero-spam route draft
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-[13px] font-semibold text-[#1E3528]">
                          Which states or regions call to you?{' '}
                          <span className="font-normal text-[#5E554B]">
                            (Select one or more)
                          </span>
                        </label>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {SELECTABLE_STATES.map((st) => {
                            const selected = states.includes(st);
                            return (
                              <motion.button
                                key={st}
                                type="button"
                                whileTap={{ scale: 0.96 }}
                                onClick={() => toggleState(st)}
                                className={`inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#1E3528] bg-[#1E3528] text-[#F7F3EB]'
                                    : 'border-[#1E3528]/18 bg-[#F7F3EB] text-[#2B2B2B] hover:border-[#D97B29]'
                                }`}
                              >
                                {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                                {st}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-[#1E3528]">
                          Preferred terrain vibe
                        </label>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {TRIP_VIBES.map((v) => {
                            const selected = vibe === v;
                            return (
                              <motion.button
                                key={v}
                                type="button"
                                whileTap={{ scale: 0.96 }}
                                onClick={() => setVibe(v)}
                                className={`rounded-sm border px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#D97B29] bg-[#D97B29] text-white'
                                    : 'border-[#1E3528]/16 bg-white text-[#2B2B2B]/85 hover:border-[#D97B29]/60'
                                }`}
                              >
                                {v}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-[13px] font-semibold text-[#1E3528]">
                          Preferred travel month
                        </label>
                        <div className="mt-2.5 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                          {MONTHS.map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setMonth(m)}
                              className={`rounded-sm border py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                                month === m
                                  ? 'border-[#1E3528] bg-[#1E3528] text-[#F7F3EB]'
                                  : 'border-[#1E3528]/15 bg-[#F7F3EB] text-[#2B2B2B] hover:border-[#D97B29]'
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-[13px] font-semibold text-[#1E3528]">
                            Trip duration
                          </label>
                          <div className="mt-2.5 grid grid-cols-2 gap-2">
                            {DURATION_OPTIONS.map((opt) => (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => setDuration(opt.value)}
                                className={`rounded-sm border py-2 text-[12.5px] font-medium transition-colors cursor-pointer tabular-nums ${
                                  duration === opt.value
                                    ? 'border-[#D97B29] bg-[#D97B29] text-white'
                                    : 'border-[#1E3528]/15 bg-[#F7F3EB] text-[#2B2B2B] hover:border-[#D97B29]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="group-size-slider"
                            className="flex items-center justify-between text-[13px] font-semibold text-[#1E3528]"
                          >
                            <span>Group size</span>
                            <span className="font-mono text-[13px] text-[#B9631B] tabular-nums">
                              {groupSize} {groupSize === 1 ? 'traveler' : 'travelers'}
                            </span>
                          </label>
                          <input
                            id="group-size-slider"
                            type="range"
                            min={1}
                            max={10}
                            value={groupSize}
                            onChange={(e) => setGroupSize(Number(e.target.value))}
                            className="mt-5 w-full accent-[#D97B29] cursor-pointer"
                          />
                          <div className="mt-1 flex justify-between font-mono text-[10px] text-[#665C52] tabular-nums">
                            <span>Solo</span>
                            <span>Sweet spot (4–8)</span>
                            <span>10</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[13px] font-semibold text-[#1E3528]">
                          Travel pace
                        </label>
                        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {(
                            ['Slow & Serene', 'Rugged Adventure'] as const
                          ).map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setPace(option)}
                              className={`rounded-sm border p-3.5 text-left transition-colors cursor-pointer ${
                                pace === option
                                  ? 'border-[#1E3528] bg-[#1E3528] text-[#F7F3EB]'
                                  : 'border-[#1E3528]/16 bg-[#F7F3EB] text-[#2B2B2B] hover:border-[#D97B29]'
                              }`}
                            >
                              <span className="block font-serif text-[16px] font-semibold">
                                {option}
                              </span>
                              <span
                                className={`mt-0.5 block text-[12px] ${
                                  pace === option
                                    ? 'text-[#F7F3EB]/80'
                                    : 'text-[#5E554B]'
                                }`}
                              >
                                {option === 'Slow & Serene'
                                  ? 'Long bungalow mornings, tea walks & gentle drives'
                                  : 'Dawn 4x4 climbs, waterfall hikes & canyon camps'}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 block text-[12px] font-semibold text-[#1E3528]">
                            Your Name *
                          </span>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Karthik Menon"
                            className="h-11 w-full rounded-sm border border-[#1E3528]/20 bg-[#F7F3EB]/60 px-3.5 text-[14px] text-[#2B2B2B] placeholder:text-[#7A7065] focus:border-[#D97B29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97B29]/20"
                          />
                        </label>

                        <label className="block">
                          <span className="mb-1.5 block text-[12px] font-semibold text-[#1E3528]">
                            Email or Phone *
                          </span>
                          <input
                            type="text"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder="you@domain.com or +91..."
                            className="h-11 w-full rounded-sm border border-[#1E3528]/20 bg-[#F7F3EB]/60 px-3.5 text-[14px] text-[#2B2B2B] placeholder:text-[#7A7065] focus:border-[#D97B29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97B29]/20"
                          />
                        </label>
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block text-[12px] font-semibold text-[#1E3528]">
                          Specific trails, stays, or dietary notes
                        </span>
                        <textarea
                          rows={4}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Tell us if you have a specific package in mind, celebrating an occasion, or need vegan/vegetarian meals..."
                          className="w-full resize-none rounded-sm border border-[#1E3528]/20 bg-[#F7F3EB]/60 p-3.5 text-[14px] text-[#2B2B2B] placeholder:text-[#7A7065] focus:border-[#D97B29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D97B29]/20"
                        />
                      </label>

                      <div className="rounded-sm bg-[#ECE3D3]/65 px-4 py-3 font-mono text-[11px] text-[#5E554B] tabular-nums">
                        Summary: {states.join(', ')} · {vibe} · {month} ·{' '}
                        {duration} days · {groupSize} travelers ({pace})
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <p role="alert" className="mt-4 text-[13px] font-medium text-[#A33B20]">
                    {error}
                  </p>
                )}

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#1E3528]/10 pt-5">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setStep((prev) => (prev === 3 ? 2 : 1));
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm px-3 py-2 text-[13px] font-semibold text-[#5E554B] transition-colors hover:text-[#1E3528] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={handleNext}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#1E3528] px-6 py-2.5 text-[13px] font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29] cursor-pointer"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D97B29] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#B9631B] cursor-pointer"
                    >
                      Send My Route Request
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  )}
                </div>
              </form>
            ) : (
              /* Confirmation Card with pre-formatted WhatsApp button */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="py-4"
              >
                <div className="flex items-center gap-3 text-[#1E3528]">
                  <CheckCircle2 className="h-7 w-7 text-[#D97B29]" aria-hidden="true" />
                  <h3 className="font-serif text-[26px] font-semibold">
                    Your route sketch is saved, {name.split(' ')[0]}.
                  </h3>
                </div>

                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5E554B]">
                  Our planner will reach out to <strong className="text-[#1E3528]">{contact}</strong>{' '}
                  within 24 hours with a bespoke itinerary. Want to start the
                  conversation right away?
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-sm border border-[#1E3528]/12 bg-[#F7F3EB] p-4 text-[13px]">
                  <div>
                    <dt className="font-mono text-[10px] text-[#5E554B]">Regions</dt>
                    <dd className="mt-0.5 font-semibold text-[#1E3528]">{states.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-[#5E554B]">Terrain Vibe</dt>
                    <dd className="mt-0.5 font-semibold text-[#1E3528]">{vibe}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-[#5E554B]">Window &amp; Duration</dt>
                    <dd className="mt-0.5 font-semibold text-[#1E3528] tabular-nums">
                      {month} · {duration} Days
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-[#5E554B]">Group &amp; Pace</dt>
                    <dd className="mt-0.5 font-semibold text-[#1E3528] tabular-nums">
                      {groupSize} travelers · {pace}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#1E3528] px-5 py-2.5 text-[13px] font-semibold text-[#F7F3EB] transition-colors hover:bg-[#D97B29]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#1E3528]/20 px-4 py-2 text-[13px] font-medium text-[#2B2B2B] hover:border-[#D97B29] cursor-pointer"
                  >
                    Draft Another Trip
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
