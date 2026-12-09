import { useMemo, useState } from 'react';
import { ArrowRight, PenSquare, Search } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { SITE_IMAGES } from '../data/assets';
import { BLOG_CATEGORIES } from '../data/journalData';
import { Link, usePageMeta } from '../lib/router';
import { BlogCategory } from '../types/site';

const PAGE_SIZE = 6;

export function JournalPage() {
  const { articles } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  usePageMeta({
    title: 'THE DAYBREAK SOCIAL JOURNAL – Coffee Guides & Café Culture',
    description:
      'Stories, brewing guides, coffee education, and pairings from the world of specialty coffee, bakery favourites, and good conversations.',
    image: SITE_IMAGES.heroEspressoPour,
  });

  const publishedArticles = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [articles]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const catOk = selectedCategory === 'All' || article.category === selectedCategory;
      const searchOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q)) ||
        article.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [publishedArticles, selectedCategory, searchQuery]);

  const showFeatured = selectedCategory === 'All' && searchQuery.trim() === '' && filtered.length > 0;
  const featuredArticle = showFeatured ? filtered[0] : null;
  const gridArticles = showFeatured ? filtered.slice(1) : filtered;
  const visibleGridArticles = gridArticles.slice(0, visibleCount);
  const hasMore = visibleCount < gridArticles.length;

  return (
    <div className="bg-[#F6F0E6] pb-24">
      {/* Header */}
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                Editorial &amp; Coffee Education
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#202A35] sm:text-5xl">
                THE DAYBREAK SOCIAL JOURNAL.
              </h1>
              <p className="text-base leading-relaxed text-[#202A35]/80">
                Stories, ideas and little discoveries from the world of coffee, bakery favourites and
                good conversations.
              </p>
            </div>

            <Link
              to="/studio"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#202A35]/20 bg-[#F6F0E6] px-4 py-2 text-xs font-semibold text-[#202A35] whitespace-nowrap shrink-0 hover:bg-[#F4D66D] transition-colors"
            >
              <PenSquare className="w-4 h-4" />
              <span>Manage Journal CMS</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#202A35] text-[#F4D66D]'
                      : 'border border-[#202A35]/15 bg-[#FBF8F3] text-[#202A35]/80 hover:border-[#202A35]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#202A35]/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search articles, topics..."
              aria-label="Search journal articles"
              className="min-h-[42px] w-full rounded-lg border border-[#202A35]/15 bg-[#FBF8F3] pl-9 pr-4 text-sm text-[#202A35] placeholder:text-[#202A35]/45 focus:border-[#202A35] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] lg:grid-cols-12">
            <Link
              to={`/journal/${featuredArticle.slug}`}
              className="aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#EAE1D3] lg:col-span-7"
            >
              <ResilientImage
                src={featuredArticle.heroImage}
                alt={featuredArticle.imageAlt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#C84D33]">
                  Featured Story · {featuredArticle.category} · {featuredArticle.readingTime}
                </p>
                <h2 className="font-display text-2xl font-semibold leading-snug text-[#202A35] sm:text-3xl">
                  <Link
                    to={`/journal/${featuredArticle.slug}`}
                    className="hover:text-[#C84D33] transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-[#202A35]/80 sm:text-base">
                  {featuredArticle.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#202A35]/10 pt-4 text-xs text-[#202A35]/65">
                <span>
                  {featuredArticle.author} · {featuredArticle.publishedAt}
                </span>
                <Link
                  to={`/journal/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#202A35] hover:text-[#C84D33]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {visibleGridArticles.length === 0 && !featuredArticle ? (
          <div className="rounded-2xl border border-[#202A35]/10 bg-[#FBF8F3] p-12 text-center">
            <p className="font-display text-xl text-[#202A35]">No journal articles matched.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-[#F4D66D] px-4 py-2 text-xs font-semibold text-[#202A35]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGridArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#FBF8F3]"
              >
                <Link
                  to={`/journal/${article.slug}`}
                  className="aspect-[4/3] overflow-hidden bg-[#EAE1D3]"
                >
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
                    <h2 className="font-display text-xl font-semibold leading-snug text-[#202A35]">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="hover:text-[#C84D33] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#202A35]/80 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#202A35]/10 pt-3 text-xs text-[#202A35]/65">
                    <span>
                      {article.author} · {article.publishedAt}
                    </span>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#202A35] hover:text-[#C84D33]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="rounded-lg border border-[#202A35]/20 bg-[#FBF8F3] px-6 py-3 text-xs font-semibold text-[#202A35] hover:bg-[#F4D66D] transition-colors"
            >
              Load More Articles
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
