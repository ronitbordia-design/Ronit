import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Share2 } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { Link, usePageMeta } from '../lib/router';

export function JournalArticlePage({ slug }: { slug: string }) {
  const { articles } = useSiteData();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const article = articles.find((a) => a.slug === slug);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const published = articles.filter((a) => a.status === 'published' && a.slug !== article.slug);
    const sameCat = published.filter((a) => a.category === article.category);
    const others = published.filter((a) => a.category !== article.category);
    return [...sameCat, ...others].slice(0, 3);
  }, [articles, article]);

  const articleJsonLd = useMemo(() => {
    if (!article) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedAt,
      author: {
        '@type': 'Organization',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'DAYBREAK SOCIAL',
      },
      keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
    };
  }, [article]);

  usePageMeta({
    title: article ? article.seoTitle || `${article.title} | DAYBREAK SOCIAL` : 'Article Not Found | DAYBREAK SOCIAL',
    description: article ? article.metaDescription || article.excerpt : 'Read coffee stories on The Daybreak Social Journal.',
    image: article?.heroImage,
    jsonLd: articleJsonLd,
  });

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#202A35]">Article not found</h1>
        <p className="text-sm text-[#202A35]/75">
          The article you requested could not be located in The Daybreak Social Journal.
        </p>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 rounded-lg bg-[#202A35] px-5 py-2.5 text-xs font-semibold text-[#F4D66D]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      setCopiedUrl(true);
    }
  };

  return (
    <article className="bg-[#F6F0E6] pb-24">
      {/* Reading Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-transparent pointer-events-none">
        <div className="h-full bg-[#E56A4F] transition-[width] duration-75" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Article Header */}
      <header className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-12 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#202A35]/75 hover:text-[#C84D33] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>

          <div className="mt-6 space-y-4">
            <p className="text-xs font-medium text-[#C84D33]">
              {article.category} · {article.readingTime} · {article.publishedAt}
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#202A35] sm:text-5xl leading-[1.1]">
              {article.title}
            </h1>
            <p className="text-base leading-relaxed text-[#202A35]/80 sm:text-lg">
              {article.excerpt}
            </p>
            <p className="text-xs text-[#202A35]/65">By {article.author}</p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#202A35]/10 bg-[#EAE1D3]">
            <ResilientImage
              src={article.heroImage}
              alt={article.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content + Table of Contents */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-12">
        {/* Table of Contents */}
        {article.sections.length > 2 && (
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-[#202A35]/10 bg-[#FBF8F3] p-5 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#202A35]/60 uppercase">
                In This Article
              </p>
              <nav aria-label="Table of contents" className="space-y-2">
                {article.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-xs leading-relaxed text-[#202A35]/80 hover:text-[#C84D33] transition-colors"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}

        {/* Body Prose */}
        <div className={`${article.sections.length > 2 ? 'lg:col-span-8' : 'lg:col-span-12 mx-auto'} max-w-2xl space-y-10`}>
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
              {sec.level === 2 ? (
                <h2 className="font-display text-2xl font-semibold text-[#202A35] sm:text-3xl">
                  {sec.heading}
                </h2>
              ) : (
                <h3 className="font-display text-xl font-semibold text-[#202A35] sm:text-2xl">
                  {sec.heading}
                </h3>
              )}

              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-[1.78] text-[#202A35]/85">
                  {p}
                </p>
              ))}

              {sec.image && (
                <figure className="my-6 overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#FBF8F3]">
                  <ResilientImage
                    src={sec.image}
                    alt={sec.imageAlt || sec.heading}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  {sec.imageCaption && (
                    <figcaption className="px-4 py-2.5 text-xs italic text-[#202A35]/70">
                      {sec.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {sec.internalLink && (
                <p className="pt-1">
                  <Link
                    to={sec.internalLink.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C84D33] underline underline-offset-4 hover:text-[#202A35]"
                  >
                    <span>{sec.internalLink.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </p>
              )}
            </section>
          ))}

          {/* Tags & Social Sharing */}
          <div className="border-t border-[#202A35]/15 pt-8 space-y-5">
            {article.tags.length > 0 && (
              <p className="text-xs text-[#202A35]/65">
                Topics: {article.tags.join(' · ')}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-[#202A35]">Share this article:</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#202A35]/20 bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-[#202A35] hover:bg-[#F4D66D]"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? 'Link Copied' : 'Copy Link'}</span>
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-[#202A35]/20 bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-[#202A35] hover:bg-[#F4D66D]"
              >
                Share on X
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${shareUrl}`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-[#202A35]/20 bg-[#FBF8F3] px-3.5 py-2 text-xs font-semibold text-[#202A35] hover:bg-[#F4D66D]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl border-t border-[#202A35]/10 px-4 pt-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#202A35] mb-8">
            Related Reading from The Journal
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <article
                key={rel.id}
                className="overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#FBF8F3]"
              >
                <Link to={`/journal/${rel.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#EAE1D3]">
                  <ResilientImage
                    src={rel.heroImage}
                    alt={rel.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#202A35]/65">
                    {rel.category} · {rel.readingTime}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#202A35]">
                    <Link to={`/journal/${rel.slug}`} className="hover:text-[#C84D33]">
                      {rel.title}
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
