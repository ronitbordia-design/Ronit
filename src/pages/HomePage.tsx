import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Coffee, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroVideoCanvas } from '../components/HeroVideoCanvas';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { SITE_IMAGES } from '../data/assets';
import { FARM_TO_CUP_STAGES, QUIZ_QUESTIONS } from '../data/coffeeJourneyData';
import { MENU_CATEGORIES } from '../data/menuData';
import { Link, usePageMeta } from '../lib/router';
import { MenuCategory } from '../types/site';

const BARISTA_CRAFT_STEPS = [
  {
    index: '01',
    title: 'Coffee Preparation',
    detail: 'Every morning begins before the first guest walks in—calibrating water temperature, weighing doses, and warming ceramic cups.',
  },
  {
    index: '02',
    title: 'Grinding & Brewing',
    detail: 'Whole beans are ground fresh to order so volatile aromatics stay alive from burr to portafilter.',
  },
  {
    index: '03',
    title: 'Espresso Machine Operation',
    detail: 'Even distribution, steady tamping pressure, and careful extraction timing yield balanced syrupy crema.',
  },
  {
    index: '04',
    title: 'Milk Steaming',
    detail: 'Steaming dairy or oat milk just until glossy microfoam forms brings out gentle natural sweetness.',
  },
  {
    index: '05',
    title: 'Latte Art',
    detail: 'A steady final pour finishes every cup with warmth and care—never rushed, always inviting.',
  },
];

export function HomePage() {
  const { menuItems, articles, reviews, siteConfig } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Signature Coffee');
  const [activeCraftIdx, setActiveCraftIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [teaserChoice, setTeaserChoice] = useState<string | null>(null);

  usePageMeta({
    title: 'DAYBREAK SOCIAL – Contemporary All-Day Café & Specialty Coffee',
    description:
      'Good days start around the table. Explore DAYBREAK SOCIAL, a contemporary all-day café and brunch brand built for great coffee and easy connection.',
    image: SITE_IMAGES.heroEspressoPour,
  });

  const previewItems = menuItems
    .filter((item) => item.category === selectedCategory)
    .slice(0, 4);

  const publishedArticles = articles
    .filter((a) => a.status === 'published')
    .slice(0, 3);

  const teaserQuestion = QUIZ_QUESTIONS[0];
  const selectedTeaserOption = teaserQuestion.options.find((o) => o.id === teaserChoice);
  const currentReview = reviews[reviewIdx % Math.max(reviews.length, 1)];

  return (
    <div>
      {/* 4.1 Cinematic Hero Section */}
      <section className="relative flex min-h-[84vh] items-end overflow-hidden bg-[#202A35] text-[#F6F0E6]">
        <HeroVideoCanvas />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F4D66D] uppercase">
              ALL-DAY BRUNCH · SIGNATURE DRINKS · GOOD COMPANY
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#FBF8F3] sm:text-5xl lg:text-6xl leading-[1.06]">
              {siteConfig.heroHeadline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#F6F0E6]/90 sm:text-lg">
              {siteConfig.heroSupportingText}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F4D66D] px-6 py-3 text-sm font-semibold text-[#202A35] transition-colors duration-150 hover:bg-[#FBF8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D66D]"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F6F0E6]/40 bg-[#202A35]/45 px-6 py-3 text-sm font-semibold text-[#F6F0E6] backdrop-blur-sm transition-colors duration-150 hover:border-[#F4D66D] hover:text-[#F4D66D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D66D]"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4.2 Our Mission */}
      <section className="bg-[#F6F0E6] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Our Mission
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl lg:text-5xl leading-[1.12]">
              A LITTLE MORE THAN JUST COFFEE.
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#202A35]/85">
              <p>
                DAYBREAK SOCIAL began with a simple observation: the best part of any morning rarely happens in a hurry.
                It happens when sunlight reaches the corner table, a fresh cup arrives warm, and nobody checks the clock.
              </p>
              <p>
                We pair thoughtful coffee craft with unpretentious all-day plates—crisp sourdough, golden bakes,
                and house coolers made for lingering well past breakfast. Because quality only matters when it feels
                welcoming enough to share every day.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35] underline decoration-[#E56A4F] decoration-2 underline-offset-4 hover:text-[#C84D33] transition-colors"
              >
                <span>Read our full brand story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#FBF8F3]">
              <ResilientImage
                src={SITE_IMAGES.brunchTableSpread}
                alt="Sunlit all-day brunch table with avocado sourdough toast, pancakes, flat white, and citrus cooler"
                className="h-full min-h-[340px] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4.3 The Hands Behind Every Cup */}
      <section className="border-y border-[#202A35]/10 bg-[#FBF8F3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#EAE1D3]">
                <ResilientImage
                  src={SITE_IMAGES.baristaCraftHands}
                  alt="Barista hands tamping freshly ground coffee and steaming milk at the espresso bar"
                  className="h-full min-h-[360px] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                  Craft &amp; Technique
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
                  THE HANDS BEHIND EVERY CUP.
                </h2>
                <p className="text-sm leading-relaxed text-[#202A35]/80">
                  Great hospitality lives in small, quiet habits—patience at the grinder, steady hands at the steam wand,
                  and attentive care on every pour.
                </p>
              </div>

              <div className="divide-y divide-[#202A35]/10 border-y border-[#202A35]/10">
                {BARISTA_CRAFT_STEPS.map((step, index) => {
                  const isActive = index === activeCraftIdx;
                  return (
                    <button
                      key={step.index}
                      type="button"
                      onClick={() => setActiveCraftIdx(index)}
                      className="w-full py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#202A35]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-display text-lg font-medium text-[#202A35]">
                          <span className="mr-3 font-mono text-xs text-[#C84D33] tabular-nums">
                            {step.index}.
                          </span>
                          {step.title}
                        </span>
                        <span className="text-xs font-medium text-[#202A35]/60">
                          {isActive ? 'Viewing' : 'Read'}
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-2 pl-7 text-sm leading-relaxed text-[#202A35]/80">
                          {step.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.4 Menu Preview */}
      <section className="bg-[#F6F0E6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                Proposed Sample Menu
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
                Morning pours, all-day plates &amp; warm bakery favourites.
              </h2>
              <p className="text-sm text-[#202A35]/75">
                All dishes and drinks shown below represent proposed sample offerings editable by the café owner.
              </p>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-lg bg-[#202A35] px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E56A4F] hover:text-white"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="mt-8 flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#F4D66D] text-[#202A35]'
                      : 'border border-[#202A35]/15 bg-[#FBF8F3] text-[#202A35]/80 hover:border-[#202A35]/35 hover:text-[#202A35]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#FBF8F3] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE1D3]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div>
                    <p className="text-xs text-[#202A35]/60">
                      {item.category} · {item.dietaryLabels[0] || 'Proposed'}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#202A35]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#202A35]/75 line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <p className="pt-2 border-t border-[#202A35]/10 font-mono text-xs text-[#C84D33] tabular-nums">
                    {item.priceLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 Café Experience Preview & Custom Storefront Illustration */}
      <section className="border-y border-[#202A35]/10 bg-[#FBF8F3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                Café Experience
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
                Designed for daylight, easy conversation &amp; lingering longer.
              </h2>
              <p className="text-base leading-relaxed text-[#202A35]/80">
                From open coffee counters and warm oak tables to quiet sunlit benches outside, explore our
                illustrative café concept, menu gallery, and interactive 360-style walkthrough.
              </p>
              <ul className="space-y-2 text-sm text-[#202A35]/85">
                <li>01. Sunlit interior atmosphere &amp; natural oak seating</li>
                <li>02. Open coffee counter &amp; warm bakery shelf</li>
                <li>03. Welcoming corner benches for unhurried catch-ups</li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/cafe-experience"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#202A35] px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] transition-colors hover:bg-[#E56A4F] hover:text-white"
                >
                  <span>Explore Café Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <figure className="overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#F6F0E6]">
                <ResilientImage
                  src={SITE_IMAGES.storefrontCartoon}
                  alt="Original custom editorial illustration of the DAYBREAK SOCIAL storefront concept"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-[#202A35]/70">
                  Original Storefront Illustration · Illustrative Brand Concept
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#F6F0E6]">
                <ResilientImage
                  src={SITE_IMAGES.cafeSunlitInterior}
                  alt="Illustrative sunlit interior atmosphere with oak tables and olive trees"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-[#202A35]/70">
                  Sunlit Interior Atmosphere · Illustrative Concept View
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 4.6 From Farm to Cup Preview */}
      <section className="bg-[#202A35] py-20 text-[#F6F0E6] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F4D66D] uppercase">
                From Farm to Cup
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#FBF8F3] sm:text-4xl">
                Seven stages between a coffee cherry and your morning cup.
              </h2>
            </div>
            <Link
              to="/our-coffee"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F4D66D] px-5 py-2.5 text-sm font-semibold text-[#202A35] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FBF8F3]"
            >
              <span>Explore the Coffee Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {FARM_TO_CUP_STAGES.map((stage) => (
              <Link
                key={stage.number}
                to="/our-coffee"
                className="group rounded-xl border border-[#F6F0E6]/15 bg-[#F6F0E6]/5 p-4 transition-colors hover:border-[#F4D66D] hover:bg-[#F6F0E6]/10"
              >
                <span className="font-mono text-xs text-[#F4D66D] tabular-nums">
                  {stage.number}
                </span>
                <h3 className="mt-2 font-display text-base font-medium text-[#FBF8F3] group-hover:text-[#F4D66D]">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F6F0E6]/70">
                  {stage.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4.7 Coffee Lover's Corner Preview */}
      <section className="bg-[#F4D66D]/35 py-20 lg:py-24 border-b border-[#202A35]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Coffee Lover&apos;s Corner</span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
              A LITTLE COFFEE. A LOT OF PERSONALITY.
            </h2>
            <p className="text-base leading-relaxed text-[#202A35]/85">
              Because everyone has a coffee story. Try our quick warm-up prompt below, or take the full
              12-question personality quiz.
            </p>
            <Link
              to="/coffee-lovers-corner"
              className="inline-flex items-center gap-2 rounded-lg bg-[#202A35] px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] transition-colors hover:bg-[#E56A4F] hover:text-white"
            >
              <span>Start the Full 12-Question Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-[#202A35]/15 bg-[#FBF8F3] p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-medium text-[#202A35]/60">
              Sample Prompt 01 of 12
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-[#202A35]">
              {teaserQuestion.question}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {teaserQuestion.options.map((opt) => {
                const picked = teaserChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTeaserChoice(opt.id)}
                    className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                      picked
                        ? 'border-[#202A35] bg-[#F4D66D] font-medium text-[#202A35]'
                        : 'border-[#202A35]/15 bg-[#F6F0E6]/60 text-[#202A35]/85 hover:border-[#202A35]/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {selectedTeaserOption && (
              <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[#9BAA8A]/40 bg-[#9BAA8A]/15 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#202A35]">{selectedTeaserOption.reaction}</p>
                <Link
                  to="/coffee-lovers-corner"
                  className="text-xs font-semibold text-[#C84D33] whitespace-nowrap shrink-0 underline underline-offset-4"
                >
                  Continue 11 more →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4.8 Journal / Blog Preview */}
      <section className="bg-[#F6F0E6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                The Daybreak Social Journal
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
                Stories, brewing guides &amp; coffee culture notes.
              </h2>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 rounded-lg border border-[#202A35]/20 bg-[#FBF8F3] px-5 py-2.5 text-sm font-semibold text-[#202A35] whitespace-nowrap shrink-0 transition-colors hover:border-[#202A35] hover:bg-[#F4D66D]"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {publishedArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#FBF8F3]"
              >
                <Link to={`/journal/${article.slug}`} className="aspect-[4/3] overflow-hidden bg-[#EAE1D3]">
                  <ResilientImage
                    src={article.heroImage}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#202A35]/65">
                      {article.category} · {article.readingTime}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#202A35]">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="hover:text-[#C84D33] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#202A35]/80 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202A35] hover:text-[#C84D33] transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.9 Customer Reviews Preview */}
      <section className="border-t border-[#202A35]/10 bg-[#FBF8F3] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                Guest Voices · Sample Placeholders
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-4xl">
                KIND WORDS FROM OUR GUESTS.
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewIdx((prev) => (prev - 1 + reviews.length) % reviews.length)}
                aria-label="Previous guest review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#202A35]/20 bg-[#F6F0E6] text-[#202A35] hover:bg-[#F4D66D] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((prev) => (prev + 1) % reviews.length)}
                aria-label="Next guest review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#202A35]/20 bg-[#F6F0E6] text-[#202A35] hover:bg-[#F4D66D] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {currentReview && (
            <div className="mt-8 rounded-2xl border border-[#202A35]/12 bg-[#F6F0E6] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4 text-xs text-[#202A35]/65">
                <span className="inline-flex items-center gap-2 font-medium text-[#C84D33]">
                  <Coffee className="w-4 h-4" aria-hidden="true" />
                  {currentReview.isSample
                    ? 'Illustrative Sample Layout — Ready for Verified Guest Reviews'
                    : 'Verified Guest Review'}
                </span>
                <span className="font-mono tabular-nums">
                  0{(reviewIdx % reviews.length) + 1} / 0{reviews.length}
                </span>
              </div>

              <blockquote className="mt-6 font-display text-xl italic leading-relaxed text-[#202A35] sm:text-2xl">
                &ldquo;{currentReview.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#202A35]/10 pt-4 text-sm">
                <div>
                  <p className="font-semibold text-[#202A35]">{currentReview.guestName}</p>
                  <p className="text-xs text-[#202A35]/65">{currentReview.visitContext}</p>
                </div>
                <Link
                  to="/studio"
                  className="text-xs font-medium text-[#202A35]/75 underline underline-offset-4 hover:text-[#C84D33]"
                >
                  Add verified reviews in Owner Studio
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
