import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from '../components/ResilientImage';
import { SITE_IMAGES } from '../data/assets';
import { Link, usePageMeta } from '../lib/router';

const STORY_CHAPTERS = [
  {
    index: '01',
    title: 'Brand Introduction',
    heading: 'A sunlit neighbourhood café built for the everyday.',
    body: [
      'DAYBREAK SOCIAL is conceived as a contemporary all-day café where bright mornings, relaxed brunches, signature drinks, and unhurried conversations naturally belong together.',
      'Instead of dim corners or rushed takeaway counters, every detail leans toward warmth, daylight, clear flavours, and generous hospitality from first espresso to late-afternoon cake.',
    ],
  },
  {
    index: '02',
    title: 'Our Philosophy',
    heading: 'Good days start around the table.',
    body: [
      'We believe the ritual of stepping out for coffee should feel effortless and uplifting—never pretentious, intimidating, or hurried.',
      'Whether you arrive alone with a notebook or gather four friends for Sunday pancakes, a thoughtful table gives ordinary hours room to breathe.',
    ],
  },
  {
    index: '03',
    title: 'Our Mission',
    heading: 'Consistent craft paired with genuine human warmth.',
    body: [
      'Our mission is straightforward: serve balanced specialty coffee and house coolers alongside honest, freshly prepared café food in a bright space that makes neighbourhood connection easy.',
      'Great coffee opens the door; kindness and calm atmosphere are what turn a first visit into a weekly ritual.',
    ],
  },
  {
    index: '04',
    title: 'The Meaning Behind DAYBREAK SOCIAL',
    heading: 'Light at the start of the day, and company worth sharing it with.',
    body: [
      '"Daybreak" speaks to fresh energy—morning sun across warm stone, clean optimism, and starting the day with intention rather than noise.',
      '"Social" honours what coffee culture has always done best: pulling people away from screens and across from each other around a welcoming table.',
    ],
  },
  {
    index: '05',
    title: 'Food, Hospitality & Everyday Connection',
    heading: 'All-day plates that stay honest, bright, and comforting.',
    body: [
      'Great drinks deserve equally thoughtful food. Our proposed menu direction blends crisp sourdough toasts, fluffy buttermilk pancakes, vibrant grain bowls, warm toasties, and classic butter-laminated pastries.',
      'Everything is designed to pair naturally with espresso or chilled coolers—easy to share down the middle of the table or savour slowly on your own.',
    ],
  },
  {
    index: '06',
    title: 'Conversations & Community',
    heading: 'Your sunny corner of the everyday.',
    body: [
      'Neighbourhoods thrive when they have gathering places with personality. From quiet morning thinkers and weekend brunch regulars to creative meetups, DAYBREAK SOCIAL aims to be the kind of room where conversations start easily and last a little longer.',
    ],
  },
];

export function OurStoryPage() {
  usePageMeta({
    title: 'Our Story – MORE THAN A PLACE. A FEELING. | DAYBREAK SOCIAL',
    description:
      'Discover the philosophy, mission, and meaning behind DAYBREAK SOCIAL—an all-day café built around bright mornings, specialty coffee, and meaningful connection.',
    image: SITE_IMAGES.storefrontCartoon,
  });

  return (
    <div className="bg-[#F6F0E6]">
      {/* Editorial Hero */}
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Our Story
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#202A35] sm:text-5xl lg:text-6xl leading-[1.08]">
              MORE THAN A PLACE. A FEELING.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#202A35]/80 sm:text-lg">
              Warmth, clarity, and everyday connection—shaped by sunlit architecture, honest café cooking,
              and a genuine love for good coffee.
            </p>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-[#202A35]/12 bg-[#F6F0E6] lg:col-span-6">
            <ResilientImage
              src={SITE_IMAGES.storefrontCartoon}
              alt="Custom editorial cartoon illustration of the DAYBREAK SOCIAL corner café storefront concept"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-[#202A35]/10 px-5 py-3 text-xs text-[#202A35]/70">
              Original Illustrative Storefront Concept — Hand-drawn editorial artwork for DAYBREAK SOCIAL.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Six Storytelling Chapters */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6 lg:px-8">
          {STORY_CHAPTERS.map((chapter) => (
            <motion.article
              key={chapter.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-6 border-b border-[#202A35]/10 pb-12 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="font-mono text-xs font-medium text-[#C84D33] tabular-nums">
                  {chapter.index}
                </span>
                <p className="text-xs font-semibold tracking-wider text-[#202A35]/65 uppercase">
                  {chapter.title}
                </p>
              </div>
              <div className="space-y-4 md:col-span-8">
                <h2 className="font-display text-2xl font-semibold text-[#202A35] sm:text-3xl">
                  {chapter.heading}
                </h2>
                {chapter.body.map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#202A35]/85">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Editorial Closing Visual & Links */}
      <section className="border-t border-[#202A35]/10 bg-[#202A35] py-16 text-[#F6F0E6]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#F6F0E6]/15 lg:col-span-6">
            <ResilientImage
              src={SITE_IMAGES.baristaCraftHands}
              alt="Barista hands preparing espresso at DAYBREAK SOCIAL"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-[#FBF8F3]">
              Continue exploring our coffee &amp; table culture.
            </h2>
            <p className="text-base leading-relaxed text-[#F6F0E6]/80">
              Walk through the seven agricultural and roasting stages behind every cup, or browse our
              proposed all-day café menu.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/our-coffee"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F4D66D] px-5 py-2.5 text-sm font-semibold text-[#202A35] hover:bg-[#FBF8F3] transition-colors"
              >
                <span>From Farm to Cup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F6F0E6]/35 px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] hover:border-[#F4D66D] hover:text-[#F4D66D] transition-colors"
              >
                <span>View Proposed Menu</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
