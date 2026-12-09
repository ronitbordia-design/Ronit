import { ReviewItem, SiteConfig } from '../types/site';
import { SITE_IMAGES } from './assets';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  addressLabel: '[Address Placeholder — Confirm café street address & city]',
  hoursLabel: '[Opening Hours Placeholder — e.g. Daily, 8:00 AM – 10:00 PM]',
  phoneLabel: '[Phone Placeholder — Add verified café phone]',
  emailLabel: '[Email Placeholder — hello@daybreaksocial.example]',
  instagramHandle: '@daybreaksocial [Placeholder]',
  instagramUrl: '',
  heroHeadline: "MORE THAN COFFEE. IT'S A FEELING.",
  heroSupportingText: 'Crafted moments, meaningful conversations and a little reason to slow down.',
};

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'sample-review-1',
    guestName: 'Sample Guest Note · Morning Regular',
    visitContext: 'Illustrative Example · All-Day Brunch',
    quote:
      'Sunny corner tables, unhurried playlists, and a flat white that lets you actually taste the coffee without rushing out the door.',
    isSample: true,
  },
  {
    id: 'sample-review-2',
    guestName: 'Sample Guest Note · Weekend Table',
    visitContext: 'Illustrative Example · Coffee & Bakery',
    quote:
      'Came in for one espresso and stayed two hours over avocado sourdough toast and warm cinnamon rolls. Effortlessly welcoming energy.',
    isSample: true,
  },
  {
    id: 'sample-review-3',
    guestName: 'Sample Guest Note · Afternoon Catch-Up',
    visitContext: 'Illustrative Example · House Coolers & Bowls',
    quote:
      'Finally a neighbourhood spot where the iced drinks feel just as thoughtful as the espresso bar, and the room stays bright all afternoon.',
    isSample: true,
  },
];

export interface VirtualTourHotspot {
  id: string;
  label: string;
  panX: number; // percentage 0 to 100 across wide panorama canvas
  panY: number;
  title: string;
  description: string;
}

export const VIRTUAL_TOUR_HOTSPOTS: VirtualTourHotspot[] = [
  {
    id: 'espresso-bar',
    label: 'The Coffee Bar',
    panX: 68,
    panY: 50,
    title: 'The Espresso & Brewing Counter',
    description:
      'An open, low-barrier coffee bar designed so guests can watch espresso extraction, milk steaming, and seasonal cooler preparation up close.',
  },
  {
    id: 'window-tables',
    label: 'Sunlit Windows',
    panX: 24,
    panY: 52,
    title: 'Daylight Window Seating',
    description:
      'Floor-to-ceiling glazing brings golden morning light across warm oak tables—built for slow breakfasts, solo reading, or quiet work.',
  },
  {
    id: 'communal-oak',
    label: 'The Social Table',
    panX: 46,
    panY: 64,
    title: 'Around the Table',
    description:
      'Generous light-timber tables paired with tomato-coral accent seating encourage unhurried conversations and shared brunch plates.',
  },
  {
    id: 'bakery-display',
    label: 'Bakery Counter',
    panX: 88,
    panY: 56,
    title: 'Warm Bakery & Pastry Shelf',
    description:
      'Laminated croissants, cinnamon rolls, cookies, and loaf cakes framed beside soft sage ceramics and clean architectural shelving.',
  },
  {
    id: 'garden-corners',
    label: 'Botanical Nook',
    panX: 12,
    panY: 60,
    title: 'Soft Sage & Terracotta Corners',
    description:
      'Indoor olive trees in matte terracotta planters soften clean plaster walls, bringing calm botanical warmth indoors.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const CAFE_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Espresso & Silky Latte Art',
    category: 'Hot Coffee · Espresso',
    caption: 'Rich crema meeting textured microfoam at the sunlit bar.',
    image: SITE_IMAGES.heroEspressoPour,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'All-Day Brunch & Citrus Cooler',
    category: 'Iced Coffee & Coolers · Breakfast',
    caption: 'Avocado sourdough toast, honeycomb buttermilk pancakes, flat white, and citrus mint cooler.',
    image: SITE_IMAGES.brunchTableSpread,
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    title: 'Croissants, Cinnamon Rolls & Brownies',
    category: 'Croissants · Cakes · Cookies · Brownies',
    caption: 'Morning laminated pastries, dark chocolate fudge brownies, and caramel-drizzled baked cheesecake.',
    image: SITE_IMAGES.bakeryCroissantPastry,
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: 'Dialing In the Morning Grind',
    category: 'Barista Craft',
    caption: 'Careful tamping and gentle milk texturing behind the counter.',
    image: SITE_IMAGES.baristaCraftHands,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Sunlit Neighbourhood Interior (Illustrative Concept)',
    category: 'Café Atmosphere',
    caption: 'Illustrative architectural concept combining oat plaster, light oak, sage greenery, and coral accents.',
    image: SITE_IMAGES.cafeSunlitInterior,
    aspect: 'wide',
  },
  {
    id: 'gal-6',
    title: 'Daybreak Social Storefront Illustration',
    category: 'Editorial Illustration',
    caption: 'Original hand-drawn storefront artwork capturing our sunny corner spirit.',
    image: SITE_IMAGES.storefrontCartoon,
    aspect: 'tall',
  },
];

export const ATMOSPHERE_THEMES = [
  {
    index: '01',
    title: 'Slow Mornings',
    detail: 'Golden hour sunlight across warm stone, unhurried sips before the city speeds up.',
  },
  {
    index: '02',
    title: 'Coffee Dates',
    detail: 'Intimate corner tables designed for long eye-contact conversations and shared sweets.',
  },
  {
    index: '03',
    title: 'Working Over Coffee',
    detail: 'Bright natural daylight, comfortable seating heights, and calm ambient soundscapes.',
  },
  {
    index: '04',
    title: 'Conversations With Friends',
    detail: 'Communal oak tables built for brunch spreads, laughter, and staying for one more round.',
  },
  {
    index: '05',
    title: 'Quiet Personal Moments',
    detail: 'A serene window seat where a paperback book and a warm Americano feel like enough.',
  },
  {
    index: '06',
    title: 'Coffee and Creativity',
    detail: 'Clean sunlit geometry that clears mental clutter for sketching, writing, and fresh ideas.',
  },
];
