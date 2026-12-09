import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from '../components/ResilientImage';
import { SITE_IMAGES } from '../data/assets';
import { FARM_TO_CUP_STAGES } from '../data/coffeeJourneyData';
import { Link, usePageMeta } from '../lib/router';

const GRIND_PROFILES = [
  {
    method: 'Espresso',
    grind: 'Fine (like table salt)',
    time: '25 – 30 sec',
    pressure: '9 Bars',
    character: 'Syrupy body, dense crema, concentrated caramel & cocoa depth.',
  },
  {
    method: 'Pour-Over Filter',
    grind: 'Medium-Fine (like coastal sand)',
    time: '2 min 45 sec – 3 min 15 sec',
    pressure: 'Gravity Percolation',
    character: 'Crisp clarity, floral aromatics, lively fruit sweetness.',
  },
  {
    method: 'Cold Brew',
    grind: 'Coarse (like cracked peppercorns)',
    time: '14 – 18 hours chilled',
    pressure: 'Cold Immersion',
    character: 'Velvety smooth chocolate finish, gentle sweetness, ultra-low bitterness.',
  },
];

export function OurCoffeePage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState(0);

  usePageMeta({
    title: 'Our Coffee – EVERY CUP HAS A JOURNEY | DAYBREAK SOCIAL',
    description:
      'Follow the seven stages of coffee from origins, harvesting, processing, and drying to roasting, grinding, and brewing at DAYBREAK SOCIAL.',
    image: SITE_IMAGES.heroEspressoPour,
  });

  const activeStage = FARM_TO_CUP_STAGES[activeStageIdx];
  const progressPercent = ((activeStageIdx + 1) / FARM_TO_CUP_STAGES.length) * 100;

  return (
    <div className="bg-[#F6F0E6]">
      {/* Hero */}
      <section className="bg-[#202A35] py-16 text-[#F6F0E6] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#F4D66D] uppercase">
              From Farm to Cup · Educational Coffee Journey
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#FBF8F3] sm:text-5xl lg:text-6xl">
              EVERY CUP HAS A JOURNEY.
            </h1>
            <p className="text-base leading-relaxed text-[#F6F0E6]/85 sm:text-lg">
              Before a single drop of espresso lands in your cup, coffee moves through seven distinct botanical,
              agricultural, and culinary stages. Note: this guide illustrates specialty coffee principles generally
              and does not claim specific unverified farm partnerships.
            </p>
          </div>

          {/* Interactive Stage Progress Bar */}
          <div className="mt-10 space-y-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F6F0E6]/15">
              <div
                className="h-full bg-[#F4D66D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
              {FARM_TO_CUP_STAGES.map((stage, idx) => {
                const active = idx === activeStageIdx;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`rounded-xl border px-3 py-3 text-left transition-colors ${
                      active
                        ? 'border-[#F4D66D] bg-[#F4D66D] text-[#202A35]'
                        : 'border-[#F6F0E6]/15 bg-[#F6F0E6]/5 text-[#F6F0E6]/85 hover:border-[#F6F0E6]/40'
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs tabular-nums ${
                        active ? 'text-[#202A35]/80' : 'text-[#F4D66D]'
                      }`}
                    >
                      Stage {stage.number}
                    </span>
                    <span className="mt-1 block font-display text-sm font-semibold leading-tight">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Active Stage Spotlight */}
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeStage.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#EAE1D3] lg:col-span-6">
              <ResilientImage
                src={activeStage.image}
                alt={activeStage.imageAlt}
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold tracking-widest text-[#C84D33] uppercase tabular-nums">
                  Stage {activeStage.number} of 07 · {activeStage.subtitle}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#202A35] sm:text-4xl">
                  {activeStage.title}
                </h2>
                <p className="text-base leading-relaxed text-[#202A35]/85">
                  {activeStage.summary}
                </p>
                <ul className="space-y-2.5 pt-2 text-sm leading-relaxed text-[#202A35]/80">
                  {activeStage.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E56A4F]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#202A35]/10 bg-[#F4D66D]/30 p-5">
                <p className="text-xs font-semibold text-[#202A35]/70 uppercase tracking-wider">
                  Key Craft Takeaway
                </p>
                <p className="mt-1 font-display text-lg font-medium text-[#202A35]">
                  {activeStage.keyTakeaway}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={activeStageIdx === 0}
                  onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-[#202A35]/20 px-4 py-2 text-xs font-semibold text-[#202A35] disabled:opacity-40 hover:bg-[#EAE1D3] transition-colors"
                >
                  Previous Stage
                </button>
                <button
                  type="button"
                  disabled={activeStageIdx === FARM_TO_CUP_STAGES.length - 1}
                  onClick={() =>
                    setActiveStageIdx((i) => Math.min(FARM_TO_CUP_STAGES.length - 1, i + 1))
                  }
                  className="rounded-lg bg-[#202A35] px-5 py-2 text-xs font-semibold text-[#F4D66D] disabled:opacity-40 hover:bg-[#E56A4F] hover:text-white transition-colors"
                >
                  Next Stage
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Complete 7-Stage Vertical Scroll Story */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#202A35] mb-10">
            All Seven Stages at a Glance
          </h2>
          <div className="divide-y divide-[#202A35]/12 border-y border-[#202A35]/12">
            {FARM_TO_CUP_STAGES.map((stage, idx) => (
              <div
                key={stage.number}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs font-semibold text-[#C84D33] tabular-nums">
                    Stage {stage.number}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#202A35]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#202A35]/65 mt-0.5">{stage.subtitle}</p>
                </div>
                <div className="md:col-span-8 space-y-3">
                  <p className="text-sm leading-relaxed text-[#202A35]/85">{stage.summary}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStageIdx(idx);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#C84D33] underline underline-offset-4 hover:text-[#202A35]"
                  >
                    Inspect Stage {stage.number} in spotlight ↑
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Grind & Brew Comparison */}
      <section className="border-t border-[#202A35]/10 bg-[#FBF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Interactive Guide
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#202A35]">
              How Grind Size Shapes Extraction
            </h2>
            <p className="text-sm text-[#202A35]/80">
              Switch brewing methods below to compare particle size, contact time, and cup character.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {GRIND_PROFILES.map((item, idx) => (
              <button
                key={item.method}
                type="button"
                onClick={() => setSelectedMethod(idx)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedMethod === idx
                    ? 'bg-[#202A35] text-[#F4D66D]'
                    : 'border border-[#202A35]/15 bg-[#F6F0E6] text-[#202A35]'
                }`}
              >
                {item.method}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-[#202A35]/12 bg-[#F6F0E6] p-6 sm:grid-cols-3 sm:p-8">
            <div>
              <p className="text-xs text-[#202A35]/60">Recommended Grind</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#202A35]">
                {GRIND_PROFILES[selectedMethod].grind}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#202A35]/60">Extraction Time &amp; Method</p>
              <p className="mt-1 font-mono text-sm font-medium text-[#C84D33] tabular-nums">
                {GRIND_PROFILES[selectedMethod].time} · {GRIND_PROFILES[selectedMethod].pressure}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#202A35]/60">Resulting Cup Profile</p>
              <p className="mt-1 text-sm leading-relaxed text-[#202A35]/85">
                {GRIND_PROFILES[selectedMethod].character}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/journal/from-farm-to-cup"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35] underline decoration-[#E56A4F] decoration-2 underline-offset-4 hover:text-[#C84D33]"
            >
              <span>Read the full Farm to Cup essay in the Journal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/journal/how-to-make-better-coffee-at-home"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35] hover:text-[#C84D33]"
            >
              <span>Home Brewing Guide →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
