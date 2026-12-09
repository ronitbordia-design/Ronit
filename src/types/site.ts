export type MenuCategory =
  | 'Signature Coffee'
  | 'House Drinks'
  | 'Breakfast & Brunch'
  | 'All-Day Café Plates'
  | 'Bakery & Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceLabel: string;
  dietaryLabels: string[];
  image: string;
  imageAlt: string;
  isProposed: boolean;
}

export type BlogCategory =
  | 'Coffee Education'
  | 'Brewing Guides'
  | 'Coffee Culture'
  | 'Café Lifestyle'
  | 'Brunch, Bakery & Pairings'
  | 'Behind the Cup';

export type ArticleStatus = 'published' | 'draft' | 'scheduled';

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2 | 3;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  internalLink?: {
    label: string;
    to: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  author: string;
  publishedAt: string;
  scheduledFor?: string;
  status: ArticleStatus;
  readingTime: string;
  heroImage: string;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tags: string[];
  sections: ArticleSection[];
}

export interface ReviewItem {
  id: string;
  guestName: string;
  visitContext: string;
  quote: string;
  isSample: boolean;
  verifiedRating?: number;
}

export interface SiteConfig {
  addressLabel: string;
  hoursLabel: string;
  phoneLabel: string;
  emailLabel: string;
  instagramHandle: string;
  instagramUrl: string;
  heroHeadline: string;
  heroSupportingText: string;
}

export interface QuizOption {
  id: string;
  label: string;
  reaction: string;
  trait: 'sunlit' | 'philosopher' | 'connector' | 'optimist' | 'creative';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizProfile {
  id: 'sunlit' | 'philosopher' | 'connector' | 'optimist' | 'creative';
  title: string;
  subtitle: string;
  description: string;
  proposedDrinkMatch: string;
  pairingSuggestion: string;
}
