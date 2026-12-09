import React, { useState } from 'react';
import { Download, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { IMAGE_GALLERY_OPTIONS, SITE_IMAGES } from '../data/assets';
import { BLOG_CATEGORIES } from '../data/journalData';
import { MENU_CATEGORIES } from '../data/menuData';
import { Link, usePageMeta } from '../lib/router';
import { ArticleStatus, BlogArticle, BlogCategory, MenuCategory } from '../types/site';

type StudioTab = 'journal' | 'menu' | 'reviews' | 'settings';

export function StudioPage() {
  const {
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    reviews,
    addReview,
    deleteReview,
    siteConfig,
    updateSiteConfig,
    resetAllToDefaults,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<StudioTab>('journal');
  const [notice, setNotice] = useState<string | null>(null);

  // Journal Editor State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artCategory, setArtCategory] = useState<BlogCategory>('Coffee Education');
  const [artStatus, setArtStatus] = useState<ArticleStatus>('published');
  const [artScheduledFor, setArtScheduledFor] = useState('');
  const [artAuthor, setArtAuthor] = useState('DAYBREAK SOCIAL Editorial');
  const [artReadTime, setArtReadTime] = useState('5 min read');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artBody, setArtBody] = useState('');
  const [artHeroImage, setArtHeroImage] = useState<string>(SITE_IMAGES.heroEspressoPour);
  const [artImageAlt, setArtImageAlt] = useState('');
  const [artSeoTitle, setArtSeoTitle] = useState('');
  const [artMetaDesc, setArtMetaDesc] = useState('');
  const [artPrimaryKw, setArtPrimaryKw] = useState('');
  const [artSecondaryKw, setArtSecondaryKw] = useState('');
  const [artTags, setArtTags] = useState('');

  // Menu Quick Add
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuCat, setNewMenuCat] = useState<MenuCategory>('Signature Coffee');
  const [newMenuPrice, setNewMenuPrice] = useState('Proposed · Owner to confirm');
  const [newMenuDesc, setNewMenuDesc] = useState('');

  // Review Quick Add
  const [newRevName, setNewRevName] = useState('');
  const [newRevContext, setNewRevContext] = useState('');
  const [newRevQuote, setNewRevQuote] = useState('');
  const [newRevVerified, setNewRevVerified] = useState(true);
  const [newRevRating, setNewRevRating] = useState(5);

  usePageMeta({
    title: 'Owner Content Studio (CMS) | DAYBREAK SOCIAL',
    description:
      'Manage DAYBREAK SOCIAL journal articles, SEO metadata, proposed menu items, verified reviews, and café contact placeholders.',
  });

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const resetArticleForm = () => {
    setEditingArticleId(null);
    setArtTitle('');
    setArtSlug('');
    setArtCategory('Coffee Education');
    setArtStatus('published');
    setArtScheduledFor('');
    setArtAuthor('DAYBREAK SOCIAL Editorial');
    setArtReadTime('5 min read');
    setArtExcerpt('');
    setArtBody('');
    setArtHeroImage(SITE_IMAGES.heroEspressoPour);
    setArtImageAlt('');
    setArtSeoTitle('');
    setArtMetaDesc('');
    setArtPrimaryKw('');
    setArtSecondaryKw('');
    setArtTags('');
  };

  const loadArticleForEdit = (article: BlogArticle) => {
    setEditingArticleId(article.id);
    setArtTitle(article.title);
    setArtSlug(article.slug);
    setArtCategory(article.category);
    setArtStatus(article.status);
    setArtScheduledFor(article.scheduledFor || '');
    setArtAuthor(article.author);
    setArtReadTime(article.readingTime);
    setArtExcerpt(article.excerpt);
    setArtBody(
      article.sections
        .map((s) => `## ${s.heading}\n\n${s.paragraphs.join('\n\n')}`)
        .join('\n\n')
    );
    setArtHeroImage(article.heroImage);
    setArtImageAlt(article.imageAlt);
    setArtSeoTitle(article.seoTitle);
    setArtMetaDesc(article.metaDescription);
    setArtPrimaryKw(article.primaryKeyword);
    setArtSecondaryKw(article.secondaryKeywords.join(', '));
    setArtTags(article.tags.join(', '));
  };

  const parseBodyToSections = (raw: string) => {
    const blocks = raw.split(/\n(?=##\s+)/).filter((b) => b.trim());
    if (blocks.length === 0) {
      return [
        {
          id: 'overview',
          heading: 'Overview',
          level: 2 as const,
          paragraphs: [raw.trim() || 'Article content coming soon.'],
        },
      ];
    }
    return blocks.map((block, idx) => {
      const lines = block.trim().split('\n');
      const firstLine = lines[0];
      const heading = firstLine.startsWith('##')
        ? firstLine.replace(/^#+\s*/, '').trim()
        : `Section ${idx + 1}`;
      const bodyLines = firstLine.startsWith('##') ? lines.slice(1) : lines;
      const paragraphs = bodyLines
        .join('\n')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      return {
        id: heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || `sec-${idx + 1}`,
        heading,
        level: 2 as const,
        paragraphs: paragraphs.length > 0 ? paragraphs : [''],
      };
    });
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim()) return;

    const cleanSlug = (
      artSlug.trim() ||
      artTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    ).replace(/^\//, '');

    const payload: Omit<BlogArticle, 'id'> = {
      slug: cleanSlug,
      title: artTitle.trim(),
      category: artCategory,
      status: artStatus,
      scheduledFor: artStatus === 'scheduled' ? artScheduledFor : undefined,
      author: artAuthor.trim() || 'DAYBREAK SOCIAL Editorial',
      publishedAt: new Date().toISOString().slice(0, 10),
      readingTime: artReadTime.trim() || '5 min read',
      excerpt: artExcerpt.trim() || artTitle.trim(),
      heroImage: artHeroImage,
      imageAlt: artImageAlt.trim() || artTitle.trim(),
      seoTitle: artSeoTitle.trim() || `${artTitle.trim()} | DAYBREAK SOCIAL`,
      metaDescription: artMetaDesc.trim() || artExcerpt.trim(),
      primaryKeyword: artPrimaryKw.trim() || 'specialty coffee',
      secondaryKeywords: artSecondaryKw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      tags: artTags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      sections: parseBodyToSections(artBody),
    };

    if (editingArticleId) {
      updateArticle(editingArticleId, payload);
      flashNotice(`Updated "${payload.title}".`);
    } else {
      addArticle(payload);
      flashNotice(`Created "${payload.title}" (${payload.status}).`);
    }
    resetArticleForm();
  };

  const handleAddMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) return;
    addMenuItem({
      name: newMenuName.trim(),
      category: newMenuCat,
      description: newMenuDesc.trim() || 'Proposed café offering.',
      priceLabel: newMenuPrice.trim() || 'Proposed · Owner to confirm',
      dietaryLabels: [],
      image: SITE_IMAGES.brunchTableSpread,
      imageAlt: `${newMenuName.trim()} at DAYBREAK SOCIAL`,
      isProposed: true,
    });
    setNewMenuName('');
    setNewMenuDesc('');
    flashNotice(`Added "${newMenuName.trim()}" to ${newMenuCat}.`);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRevName.trim() || !newRevQuote.trim()) return;
    addReview({
      guestName: newRevName.trim(),
      visitContext: newRevContext.trim() || (newRevVerified ? 'Verified Guest' : 'Sample Note'),
      quote: newRevQuote.trim(),
      isSample: !newRevVerified,
      verifiedRating: newRevVerified ? newRevRating : undefined,
    });
    setNewRevName('');
    setNewRevContext('');
    setNewRevQuote('');
    flashNotice('Guest review saved.');
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [JSON.stringify({ siteConfig, menuItems, articles, reviews }, null, 2)],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daybreak-social-content-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F6F0E6] pb-24">
      <section className="border-b border-[#202A35]/10 bg-[#202A35] py-12 text-[#F6F0E6]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#F4D66D] uppercase">
              Owner Content Management Studio
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#FBF8F3] sm:text-4xl">
              Manage Journal, Menu, Reviews &amp; Café Details
            </h1>
            <p className="max-w-2xl text-sm text-[#F6F0E6]/80">
              Changes save instantly in your browser storage and update every public page live without
              rebuilding the site.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 rounded-lg border border-[#F6F0E6]/25 px-4 py-2 text-xs font-semibold text-[#F6F0E6] hover:border-[#F4D66D]"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetAllToDefaults();
                flashNotice('Restored default DAYBREAK SOCIAL content.');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#F6F0E6]/25 px-4 py-2 text-xs font-semibold text-[#F6F0E6] hover:border-[#E56A4F]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {notice && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-[#9BAA8A] bg-[#9BAA8A]/25 px-4 py-3 text-sm font-medium text-[#202A35]"
          >
            {notice}
          </div>
        )}

        {/* Studio Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#202A35]/15 pb-4">
          {[
            { id: 'journal' as const, label: `Blog CMS (${articles.length})` },
            { id: 'menu' as const, label: `Menu Items (${menuItems.length})` },
            { id: 'reviews' as const, label: `Guest Reviews (${reviews.length})` },
            { id: 'settings' as const, label: 'Placeholders & Info' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#202A35] text-[#F4D66D]'
                  : 'border border-[#202A35]/15 bg-[#FBF8F3] text-[#202A35]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Blog CMS */}
        {activeTab === 'journal' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Existing Articles List */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#202A35]">Articles</h2>
                <button
                  type="button"
                  onClick={resetArticleForm}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F4D66D] px-3 py-1.5 text-xs font-semibold text-[#202A35]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Article</span>
                </button>
              </div>
              <div className="divide-y divide-[#202A35]/10 rounded-xl border border-[#202A35]/12 bg-[#FBF8F3]">
                {articles.map((art) => (
                  <div key={art.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#202A35]/60">
                          {art.status.toUpperCase()} · {art.category}
                        </p>
                        <h3 className="font-display text-base font-semibold text-[#202A35]">
                          {art.title}
                        </h3>
                        <p className="font-mono text-xs text-[#202A35]/55">/journal/{art.slug}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadArticleForEdit(art)}
                          className="rounded-md border border-[#202A35]/20 px-2.5 py-1 text-xs font-medium text-[#202A35] hover:bg-[#F4D66D]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteArticle(art.id);
                            if (editingArticleId === art.id) resetArticleForm();
                            flashNotice(`Deleted "${art.title}".`);
                          }}
                          aria-label={`Delete ${art.title}`}
                          className="rounded-md border border-[#C84D33]/30 p-1.5 text-[#C84D33] hover:bg-[#C84D33] hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Article Editor */}
            <form
              onSubmit={handleSaveArticle}
              className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 sm:p-8 space-y-5 lg:col-span-7"
            >
              <div className="flex items-center justify-between border-b border-[#202A35]/10 pb-3">
                <h2 className="font-display text-xl font-semibold text-[#202A35]">
                  {editingArticleId ? 'Edit Journal Article' : 'Create New Journal Article'}
                </h2>
                {editingArticleId && (
                  <Link
                    to={`/journal/${artSlug}`}
                    className="text-xs font-semibold text-[#C84D33] underline"
                  >
                    View Live Page →
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Article Title
                  </label>
                  <input
                    required
                    type="text"
                    value={artTitle}
                    onChange={(e) => setArtTitle(e.target.value)}
                    placeholder="e.g. Why Iced Coffee Tastes Sweeter Over Clear Ice"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    URL Slug (/journal/...)
                  </label>
                  <input
                    type="text"
                    value={artSlug}
                    onChange={(e) => setArtSlug(e.target.value)}
                    placeholder="auto-generated-from-title"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Category
                  </label>
                  <select
                    value={artCategory}
                    onChange={(e) => setArtCategory(e.target.value as BlogCategory)}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  >
                    {BLOG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Publishing Status
                  </label>
                  <select
                    value={artStatus}
                    onChange={(e) => setArtStatus(e.target.value as ArticleStatus)}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>

                {artStatus === 'scheduled' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#202A35] mb-1">
                      Scheduled Date
                    </label>
                    <input
                      type="date"
                      value={artScheduledFor}
                      onChange={(e) => setArtScheduledFor(e.target.value)}
                      className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={artAuthor}
                    onChange={(e) => setArtAuthor(e.target.value)}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Reading Time
                  </label>
                  <input
                    type="text"
                    value={artReadTime}
                    onChange={(e) => setArtReadTime(e.target.value)}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Featured Image
                  </label>
                  <select
                    value={artHeroImage}
                    onChange={(e) => setArtHeroImage(e.target.value)}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  >
                    {IMAGE_GALLERY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Image Alt Text
                  </label>
                  <input
                    type="text"
                    value={artImageAlt}
                    onChange={(e) => setArtImageAlt(e.target.value)}
                    placeholder="Descriptive alt text for accessibility & SEO"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Short Excerpt
                </label>
                <textarea
                  rows={2}
                  value={artExcerpt}
                  onChange={(e) => setArtExcerpt(e.target.value)}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Article Sections (use &quot;## Heading&quot; for H2 sections)
                </label>
                <textarea
                  rows={8}
                  value={artBody}
                  onChange={(e) => setArtBody(e.target.value)}
                  placeholder={'## First Section\n\nWrite clear, helpful coffee prose here...'}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm font-sans"
                />
              </div>

              {/* SEO Fields */}
              <div className="space-y-3 border-t border-[#202A35]/10 pt-4">
                <p className="text-xs font-semibold tracking-wider text-[#C84D33] uppercase">
                  SEO Metadata
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={artSeoTitle}
                    onChange={(e) => setArtSeoTitle(e.target.value)}
                    placeholder="Unique SEO Title"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={artPrimaryKw}
                    onChange={(e) => setArtPrimaryKw(e.target.value)}
                    placeholder="Primary Keyword"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={artMetaDesc}
                    onChange={(e) => setArtMetaDesc(e.target.value)}
                    placeholder="Meta Description (120–160 chars)"
                    className="sm:col-span-2 w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={artSecondaryKw}
                    onChange={(e) => setArtSecondaryKw(e.target.value)}
                    placeholder="Secondary Keywords (comma-separated)"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={artTags}
                    onChange={(e) => setArtTags(e.target.value)}
                    placeholder="Tags (comma-separated)"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="rounded-lg border border-[#202A35]/20 px-4 py-2 text-xs font-semibold text-[#202A35]"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#202A35] px-5 py-2.5 text-xs font-semibold text-[#F4D66D] hover:bg-[#E56A4F] hover:text-white transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingArticleId ? 'Update Article' : 'Save Article'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: Menu Manager */}
        {activeTab === 'menu' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddMenu}
              className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 space-y-4 lg:col-span-4 h-fit"
            >
              <h2 className="font-display text-xl font-semibold text-[#202A35]">Add Proposed Item</h2>
              <input
                required
                type="text"
                value={newMenuName}
                onChange={(e) => setNewMenuName(e.target.value)}
                placeholder="Item Name"
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <select
                value={newMenuCat}
                onChange={(e) => setNewMenuCat(e.target.value as MenuCategory)}
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              >
                {MENU_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newMenuPrice}
                onChange={(e) => setNewMenuPrice(e.target.value)}
                placeholder="Price Label"
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={newMenuDesc}
                onChange={(e) => setNewMenuDesc(e.target.value)}
                placeholder="Short description..."
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#202A35] py-2.5 text-xs font-semibold text-[#F4D66D] hover:bg-[#E56A4F] hover:text-white transition-colors"
              >
                Add to Proposed Menu
              </button>
            </form>

            <div className="divide-y divide-[#202A35]/10 rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] lg:col-span-8">
              {menuItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-[#202A35]/60">{item.category}</p>
                    <h3 className="font-display text-base font-semibold text-[#202A35]">{item.name}</h3>
                    <p className="text-xs text-[#202A35]/75">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="text"
                      aria-label={`Price for ${item.name}`}
                      value={item.priceLabel}
                      onChange={(e) => updateMenuItem(item.id, { priceLabel: e.target.value })}
                      className="w-44 rounded-lg border border-[#202A35]/20 bg-white px-2.5 py-1.5 font-mono text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => deleteMenuItem(item.id)}
                      aria-label={`Delete ${item.name}`}
                      className="rounded-lg border border-[#C84D33]/30 p-2 text-[#C84D33] hover:bg-[#C84D33] hover:text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddReview}
              className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 space-y-4 lg:col-span-5 h-fit"
            >
              <h2 className="font-display text-xl font-semibold text-[#202A35]">
                Add Verified Guest Review
              </h2>
              <input
                required
                type="text"
                value={newRevName}
                onChange={(e) => setNewRevName(e.target.value)}
                placeholder="Verified Guest Name"
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={newRevContext}
                onChange={(e) => setNewRevContext(e.target.value)}
                placeholder="Visit Context (e.g. Verified Google Review)"
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={3}
                value={newRevQuote}
                onChange={(e) => setNewRevQuote(e.target.value)}
                placeholder="Exact customer quote..."
                className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
              />
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 font-medium text-[#202A35]">
                  <input
                    type="checkbox"
                    checked={newRevVerified}
                    onChange={(e) => setNewRevVerified(e.target.checked)}
                  />
                  Mark as verified review
                </label>
                {newRevVerified && (
                  <select
                    value={newRevRating}
                    onChange={(e) => setNewRevRating(Number(e.target.value))}
                    className="rounded border border-[#202A35]/20 bg-white px-2 py-1"
                  >
                    <option value={5}>5 / 5 Stars</option>
                    <option value={4}>4 / 5 Stars</option>
                  </select>
                )}
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#202A35] py-2.5 text-xs font-semibold text-[#F4D66D]"
              >
                Publish Guest Note
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#202A35]/12 bg-[#FBF8F3] p-5"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#C84D33]">
                      {rev.isSample ? 'Sample Example' : `Verified · ${rev.verifiedRating ?? 5}/5`} ·{' '}
                      {rev.visitContext}
                    </p>
                    <p className="text-sm text-[#202A35]">&ldquo;{rev.quote}&rdquo;</p>
                    <p className="text-xs font-medium text-[#202A35]/70">{rev.guestName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReview(rev.id)}
                    aria-label="Delete review"
                    className="rounded-lg border border-[#C84D33]/30 p-2 text-[#C84D33] hover:bg-[#C84D33] hover:text-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Placeholders & Business Details */}
        {activeTab === 'settings' && (
          <div className="mt-8 max-w-3xl rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#202A35]">
              Editable Café Details &amp; Hero Copy
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Hero Main Headline
                </label>
                <input
                  type="text"
                  value={siteConfig.heroHeadline}
                  onChange={(e) => updateSiteConfig({ heroHeadline: e.target.value })}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Hero Supporting Text
                </label>
                <input
                  type="text"
                  value={siteConfig.heroSupportingText}
                  onChange={(e) => updateSiteConfig({ heroSupportingText: e.target.value })}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Café Street Address
                </label>
                <input
                  type="text"
                  value={siteConfig.addressLabel}
                  onChange={(e) => updateSiteConfig({ addressLabel: e.target.value })}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    value={siteConfig.hoursLabel}
                    onChange={(e) => updateSiteConfig({ hoursLabel: e.target.value })}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    value={siteConfig.phoneLabel}
                    onChange={(e) => updateSiteConfig({ phoneLabel: e.target.value })}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Contact Email
                  </label>
                  <input
                    type="text"
                    value={siteConfig.emailLabel}
                    onChange={(e) => updateSiteConfig({ emailLabel: e.target.value })}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={siteConfig.instagramHandle}
                    onChange={(e) => updateSiteConfig({ instagramHandle: e.target.value })}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Verified Instagram URL (optional)
                </label>
                <input
                  type="url"
                  value={siteConfig.instagramUrl}
                  onChange={(e) => updateSiteConfig({ instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
