import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal, RotateCcw, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SITE_IMAGES } from '../data/assets';
import {
  ATMOSPHERE_THEMES,
  CAFE_GALLERY_ITEMS,
  VIRTUAL_TOUR_HOTSPOTS,
} from '../data/reviewsAndExperienceData';
import { Link, usePageMeta } from '../lib/router';

export function CafeExperiencePage() {
  const [panX, setPanX] = useState(50); // 0 to 100
  const [panY, setPanY] = useState(50);
  const [activeHotspotId, setActiveHotspotId] = useState(VIRTUAL_TOUR_HOTSPOTS[0].id);
  const [tourView, setTourView] = useState<'interior' | 'storefront'>('interior');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const draggingRef = useRef<{ active: boolean; startX: number; startY: number; basePanX: number; basePanY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    basePanX: 50,
    basePanY: 50,
  });

  usePageMeta({
    title: 'Café Experience & Illustrative Tour | DAYBREAK SOCIAL',
    description:
      'Explore DAYBREAK SOCIAL’s illustrative 360-style virtual café concept, food and coffee gallery, and sunlit neighbourhood atmosphere.',
    image: SITE_IMAGES.cafeSunlitInterior,
  });

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % CAFE_GALLERY_ITEMS.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + CAFE_GALLERY_ITEMS.length) % CAFE_GALLERY_ITEMS.length
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activeHotspot =
    VIRTUAL_TOUR_HOTSPOTS.find((h) => h.id === activeHotspotId) || VIRTUAL_TOUR_HOTSPOTS[0];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      basePanX: panX,
      basePanY: panY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    const nextX = Math.min(100, Math.max(0, draggingRef.current.basePanX - dx * 0.14));
    const nextY = Math.min(100, Math.max(0, draggingRef.current.basePanY - dy * 0.1));
    setPanX(nextX);
    setPanY(nextY);
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const focusHotspot = (hotspot: (typeof VIRTUAL_TOUR_HOTSPOTS)[number]) => {
    setTourView('interior');
    setActiveHotspotId(hotspot.id);
    setPanX(hotspot.panX);
    setPanY(hotspot.panY);
  };

  const activeGalleryItem = lightboxIdx !== null ? CAFE_GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <div className="bg-[#F6F0E6]">
      {/* Header */}
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Café Experience · Illustrative Concept
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#202A35] sm:text-5xl">
              SUNLIT SPACES MADE FOR SLOW MORNINGS &amp; EASY CONVERSATION.
            </h1>
            <p className="text-base leading-relaxed text-[#202A35]/80">
              Drag through our clearly labelled illustrative virtual café concept below, inspect the
              custom storefront artwork, and browse the coffee and bakery visual gallery.
            </p>
          </div>
        </div>
      </section>

      {/* 5.1 Virtual Café Tour */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#202A35] sm:text-3xl">
                Interactive 360°-Style Café Walkthrough
              </h2>
              <p className="mt-1 text-xs text-[#202A35]/70">
                Illustrative Virtual Café Concept — Drag across the scene or tap zones below to explore seating,
                coffee counter, and lighting. (Not a live street-view capture of an existing venue.)
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setTourView('interior')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  tourView === 'interior'
                    ? 'bg-[#202A35] text-[#F4D66D]'
                    : 'border border-[#202A35]/20 bg-[#FBF8F3] text-[#202A35]'
                }`}
              >
                Interior Panorama
              </button>
              <button
                type="button"
                onClick={() => setTourView('storefront')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  tourView === 'storefront'
                    ? 'bg-[#202A35] text-[#F4D66D]'
                    : 'border border-[#202A35]/20 bg-[#FBF8F3] text-[#202A35]'
                }`}
              >
                Storefront Artwork
              </button>
            </div>
          </div>

          {tourView === 'interior' ? (
            <div className="overflow-hidden rounded-2xl border border-[#202A35]/15 bg-[#202A35]">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                role="application"
                aria-label="Interactive draggable virtual café panorama"
                className="relative h-[400px] sm:h-[500px] w-full cursor-grab active:cursor-grabbing select-none overflow-hidden touch-none"
              >
                <img
                  src={SITE_IMAGES.cafeSunlitInterior}
                  alt="Illustrative sunlit DAYBREAK SOCIAL café interior concept"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{
                    objectPosition: `${panX}% ${panY}%`,
                    transform: 'scale(1.22)',
                  }}
                  className="h-full w-full object-cover transition-[object-position] duration-75"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202A35]/75 via-transparent to-[#202A35]/25" />

                {/* Top drag hint & angle */}
                <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-[#202A35]/75 px-3 py-1.5 text-xs text-[#F6F0E6] backdrop-blur-sm">
                  <MoveHorizontal className="w-4 h-4 text-[#F4D66D]" />
                  <span>Drag to pan view · Angle {Math.round((panX / 100) * 360)}°</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPanX(50);
                    setPanY(50);
                  }}
                  className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-[#202A35]/75 px-3 py-1.5 text-xs font-medium text-[#F6F0E6] backdrop-blur-sm hover:bg-[#202A35]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Center</span>
                </button>

                {/* Active Hotspot Info Card */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md rounded-xl border border-[#F6F0E6]/20 bg-[#202A35]/85 p-4 text-[#F6F0E6] backdrop-blur-md">
                  <p className="text-xs font-semibold text-[#F4D66D] uppercase tracking-wider">
                    Illustrative Zone · {activeHotspot.label}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#FBF8F3]">
                    {activeHotspot.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F6F0E6]/85">
                    {activeHotspot.description}
                  </p>
                </div>
              </div>

              {/* Zone Navigator */}
              <div className="flex flex-wrap gap-2 border-t border-[#F6F0E6]/15 bg-[#202A35] p-4">
                {VIRTUAL_TOUR_HOTSPOTS.map((spot) => {
                  const selected = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => focusHotspot(spot)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[#F4D66D] text-[#202A35]'
                          : 'border border-[#F6F0E6]/20 text-[#F6F0E6]/85 hover:border-[#F4D66D] hover:text-[#F4D66D]'
                      }`}
                    >
                      {spot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 lg:grid-cols-12 lg:p-10">
              <div className="overflow-hidden rounded-xl border border-[#202A35]/10 lg:col-span-7">
                <ResilientImage
                  src={SITE_IMAGES.storefrontCartoon}
                  alt="Original custom cartoon-style storefront illustration for DAYBREAK SOCIAL"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="space-y-4 lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest text-[#C84D33] uppercase">
                  Custom Editorial Artwork
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#202A35] sm:text-3xl">
                  The Corner Storefront Concept
                </h3>
                <p className="text-sm leading-relaxed text-[#202A35]/80">
                  Created exclusively for DAYBREAK SOCIAL in crisp ink linework with our butter-yellow signage,
                  tomato-coral awning, oat plaster, and soft sage planters—capturing outdoor bench seating and warm
                  window glow without claiming an unconfirmed street location.
                </p>
                <Link
                  to="/our-story"
                  className="inline-block text-xs font-semibold text-[#C84D33] underline underline-offset-4"
                >
                  Read the story behind the design →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5.2 Menu & Food Gallery */}
      <section className="border-y border-[#202A35]/10 bg-[#FBF8F3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Visual Gallery
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#202A35]">
              Coffee, Coolers, Pastries &amp; All-Day Plates
            </h2>
            <p className="text-sm text-[#202A35]/75">
              Select any photograph or illustration to open the full-screen gallery viewer.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAFE_GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#202A35]/10 bg-[#F6F0E6] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#202A35]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE1D3]">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <p className="text-xs text-[#C84D33] font-medium">{item.category}</p>
                  <h3 className="font-display text-lg font-semibold text-[#202A35]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#202A35]/75">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5.3 The Café Atmosphere */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              The Café Atmosphere
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#202A35]">
              Six Moments That Define the Room
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ATMOSPHERE_THEMES.map((theme) => (
              <div
                key={theme.index}
                className="rounded-xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 space-y-2"
              >
                <span className="font-mono text-xs font-medium text-[#C84D33] tabular-nums">
                  {theme.index}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#202A35]">
                  {theme.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#202A35]/80">{theme.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeGalleryItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202A35]/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute right-4 top-4 rounded-lg border border-[#F6F0E6]/25 bg-[#202A35] p-2.5 text-[#F6F0E6] hover:bg-[#E56A4F]"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx(
                (lightboxIdx - 1 + CAFE_GALLERY_ITEMS.length) % CAFE_GALLERY_ITEMS.length
              )
            }
            aria-label="Previous image"
            className="mr-2 hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F6F0E6]/25 bg-[#202A35] text-[#F6F0E6] hover:bg-[#F4D66D] hover:text-[#202A35]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-4xl overflow-hidden rounded-2xl border border-[#F6F0E6]/15 bg-[#FBF8F3]">
            <ResilientImage
              src={activeGalleryItem.image}
              alt={activeGalleryItem.title}
              className="max-h-[70vh] w-full object-contain bg-[#202A35]"
            />
            <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#C84D33]">{activeGalleryItem.category}</p>
                <h3 className="font-display text-xl font-semibold text-[#202A35]">
                  {activeGalleryItem.title}
                </h3>
                <p className="text-sm text-[#202A35]/75">{activeGalleryItem.caption}</p>
              </div>
              <span className="font-mono text-xs text-[#202A35]/60 tabular-nums shrink-0">
                0{lightboxIdx + 1} / 0{CAFE_GALLERY_ITEMS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % CAFE_GALLERY_ITEMS.length)}
            aria-label="Next image"
            className="ml-2 hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F6F0E6]/25 bg-[#202A35] text-[#F6F0E6] hover:bg-[#F4D66D] hover:text-[#202A35]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
