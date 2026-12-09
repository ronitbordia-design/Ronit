import React, { useMemo, useState } from 'react';
import { Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { IMAGE_GALLERY_OPTIONS, SITE_IMAGES } from '../data/assets';
import { MENU_CATEGORIES } from '../data/menuData';
import { usePageMeta } from '../lib/router';
import { MenuCategory, MenuItem } from '../types/site';

export function MenuPage() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [ownerMode, setOwnerMode] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formState, setFormState] = useState<{
    name: string;
    category: MenuCategory;
    description: string;
    priceLabel: string;
    dietaryLabels: string;
    image: string;
  }>({
    name: '',
    category: 'Signature Coffee',
    description: '',
    priceLabel: 'Proposed · Owner to confirm',
    dietaryLabels: 'Vegetarian',
    image: SITE_IMAGES.brunchTableSpread,
  });

  usePageMeta({
    title: 'Coffee & Food Menu (Proposed) | DAYBREAK SOCIAL',
    description:
      'Explore DAYBREAK SOCIAL’s proposed sample menu across Signature Coffee, House Drinks, Breakfast & Brunch, All-Day Café Plates, and Bakery & Desserts.',
    image: SITE_IMAGES.brunchTableSpread,
  });

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.dietaryLabels.some((d) => d.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [menuItems, activeCategory, searchQuery]);

  const openAddModal = () => {
    setEditingItem(null);
    setFormState({
      name: '',
      category: activeCategory === 'All' ? 'Signature Coffee' : activeCategory,
      description: '',
      priceLabel: 'Proposed · Owner to confirm',
      dietaryLabels: '',
      image: SITE_IMAGES.brunchTableSpread,
    });
    setIsAdding(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormState({
      name: item.name,
      category: item.category,
      description: item.description,
      priceLabel: item.priceLabel,
      dietaryLabels: item.dietaryLabels.join(', '),
      image: item.image,
    });
    setIsAdding(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    const dietaryList = formState.dietaryLabels
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingItem) {
      updateMenuItem(editingItem.id, {
        name: formState.name.trim(),
        category: formState.category,
        description: formState.description.trim(),
        priceLabel: formState.priceLabel.trim() || 'Proposed · Owner to confirm',
        dietaryLabels: dietaryList,
        image: formState.image,
        imageAlt: `${formState.name.trim()} at DAYBREAK SOCIAL`,
      });
    } else {
      addMenuItem({
        name: formState.name.trim(),
        category: formState.category,
        description: formState.description.trim(),
        priceLabel: formState.priceLabel.trim() || 'Proposed · Owner to confirm',
        dietaryLabels: dietaryList,
        image: formState.image,
        imageAlt: `${formState.name.trim()} at DAYBREAK SOCIAL`,
        isProposed: true,
      });
    }
    setIsAdding(false);
    setEditingItem(null);
  };

  return (
    <div className="bg-[#F6F0E6] pb-24">
      {/* Header Banner */}
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
                Coffee &amp; Food · Proposed Sample Menu
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#202A35] sm:text-5xl">
                CRAFTED FOR MORNINGS, BRUNCH &amp; UNHURRIED AFTERNOONS.
              </h1>
              <p className="text-sm leading-relaxed text-[#202A35]/80 sm:text-base">
                Notice: Items listed below are proposed sample concepts for DAYBREAK SOCIAL—not confirmed live
                offerings or purchase prices. The café owner can add, edit, price, or remove items below anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setOwnerMode((prev) => !prev)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  ownerMode
                    ? 'bg-[#E56A4F] text-white'
                    : 'border border-[#202A35]/20 bg-[#F6F0E6] text-[#202A35] hover:bg-[#F4D66D]'
                }`}
              >
                <Edit3 className="w-4 h-4" />
                <span>{ownerMode ? 'Done Editing Menu' : 'Owner Menu Editor'}</span>
              </button>
              {ownerMode && (
                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#202A35] px-4 py-2 text-xs font-semibold text-[#F6F0E6] hover:bg-[#E56A4F] hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Item</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search Toolbar */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#202A35] text-[#F4D66D]'
                      : 'border border-[#202A35]/15 bg-[#FBF8F3] text-[#202A35]/80 hover:border-[#202A35]/35 hover:text-[#202A35]'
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
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drinks, dishes, dietary..."
              aria-label="Search menu items"
              className="min-h-[42px] w-full rounded-lg border border-[#202A35]/15 bg-[#FBF8F3] pl-9 pr-4 text-sm text-[#202A35] placeholder:text-[#202A35]/45 focus:border-[#202A35] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-[#202A35]/10 bg-[#FBF8F3] p-12 text-center">
            <p className="font-display text-xl text-[#202A35]">No menu items match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-[#F4D66D] px-4 py-2 text-xs font-semibold text-[#202A35]"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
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
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#202A35]/60">
                      {item.category}
                      {item.dietaryLabels.length > 0 && ` · ${item.dietaryLabels.join(' · ')}`}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#202A35]">
                      {item.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#202A35]/80">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#202A35]/10 pt-3">
                    <span className="font-mono text-xs font-medium text-[#C84D33] tabular-nums">
                      {item.priceLabel}
                    </span>

                    {ownerMode && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-md border border-[#202A35]/20 px-2.5 py-1 text-xs font-medium text-[#202A35] hover:bg-[#F4D66D]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMenuItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-md border border-[#C84D33]/30 p-1.5 text-[#C84D33] hover:bg-[#C84D33] hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Owner Add/Edit Modal */}
      {isAdding && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202A35]/65 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#202A35]/15 bg-[#FBF8F3] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#202A35]/10 pb-4">
              <h2 id="menu-modal-title" className="font-display text-xl font-semibold text-[#202A35]">
                {editingItem ? 'Edit Menu Product' : 'Add Proposed Menu Product'}
              </h2>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#202A35]/70 hover:bg-[#EAE1D3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Product Name
                </label>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="e.g. Rosemary Sea Salt Focaccia Toastie"
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, category: e.target.value as MenuCategory }))
                    }
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Price Field (Owner Configurable)
                  </label>
                  <input
                    type="text"
                    value={formState.priceLabel}
                    onChange={(e) => setFormState((s) => ({ ...s, priceLabel: e.target.value }))}
                    placeholder="e.g. ₹280 or Proposed · Owner to confirm"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202A35] mb-1">
                  Short Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
                  className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Dietary Labels (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formState.dietaryLabels}
                    onChange={(e) => setFormState((s) => ({ ...s, dietaryLabels: e.target.value }))}
                    placeholder="Vegetarian, Oat milk option"
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202A35] mb-1">
                    Photography Preset
                  </label>
                  <select
                    value={formState.image}
                    onChange={(e) => setFormState((s) => ({ ...s, image: e.target.value }))}
                    className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3 py-2 text-sm text-[#202A35]"
                  >
                    {IMAGE_GALLERY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="rounded-lg border border-[#202A35]/20 px-4 py-2 text-xs font-semibold text-[#202A35]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#202A35] px-5 py-2 text-xs font-semibold text-[#F4D66D] hover:bg-[#E56A4F] hover:text-white transition-colors"
                >
                  {editingItem ? 'Save Changes' : 'Add to Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
