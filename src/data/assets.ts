export const SITE_IMAGES = {
  heroEspressoPour: '/src/assets/images/hero_espresso_pour_1796786716068.jpg',
  brunchTableSpread: '/src/assets/images/brunch_table_spread_1796786713754.jpg',
  baristaCraftHands: '/src/assets/images/barista_craft_hands_1796786715576.jpg',
  bakeryCroissantPastry: '/src/assets/images/bakery_croissant_pastry_1796786715832.jpg',
  cafeSunlitInterior: '/src/assets/images/cafe_sunlit_interior_1796786716367.jpg',
  storefrontCartoon: '/src/assets/images/storefront_cartoon_illustration_1796786715764.jpg',
} as const;

export const IMAGE_GALLERY_OPTIONS = [
  { label: 'Espresso Pour & Latte Art', value: SITE_IMAGES.heroEspressoPour },
  { label: 'All-Day Brunch Table Spread', value: SITE_IMAGES.brunchTableSpread },
  { label: 'Barista Hands & Craft', value: SITE_IMAGES.baristaCraftHands },
  { label: 'Bakery & Croissant Counter', value: SITE_IMAGES.bakeryCroissantPastry },
  { label: 'Sunlit Café Interior Concept', value: SITE_IMAGES.cafeSunlitInterior },
  { label: 'Daybreak Social Storefront Illustration', value: SITE_IMAGES.storefrontCartoon },
] as const;
