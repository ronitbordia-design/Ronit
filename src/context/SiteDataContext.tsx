import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_BLOG_ARTICLES } from '../data/journalData';
import { INITIAL_MENU_ITEMS } from '../data/menuData';
import { INITIAL_REVIEWS, INITIAL_SITE_CONFIG } from '../data/reviewsAndExperienceData';
import { BlogArticle, MenuItem, ReviewItem, SiteConfig } from '../types/site';

interface SiteDataContextValue {
  menuItems: MenuItem[];
  articles: BlogArticle[];
  reviews: ReviewItem[];
  siteConfig: SiteConfig;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  addArticle: (article: Omit<BlogArticle, 'id'>) => BlogArticle;
  updateArticle: (id: string, patch: Partial<BlogArticle>) => void;
  deleteArticle: (id: string) => void;
  addReview: (review: Omit<ReviewItem, 'id'>) => void;
  deleteReview: (id: string) => void;
  updateSiteConfig: (patch: Partial<SiteConfig>) => void;
  resetAllToDefaults: () => void;
}

const STORAGE_KEYS = {
  menu: 'daybreak_social_menu_v1',
  articles: 'daybreak_social_articles_v1',
  reviews: 'daybreak_social_reviews_v1',
  config: 'daybreak_social_config_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    readStorage<MenuItem[]>(STORAGE_KEYS.menu, INITIAL_MENU_ITEMS)
  );
  const [articles, setArticles] = useState<BlogArticle[]>(() =>
    readStorage<BlogArticle[]>(STORAGE_KEYS.articles, INITIAL_BLOG_ARTICLES)
  );
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    readStorage<ReviewItem[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() =>
    readStorage<SiteConfig>(STORAGE_KEYS.config, INITIAL_SITE_CONFIG)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menuItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles));
    } catch {
      // Ignore storage quota errors
    }
  }, [articles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(siteConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [siteConfig]);

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = { ...item, id: `menu-${Date.now()}` };
    setMenuItems((prev) => [newItem, ...prev]);
  };

  const updateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setMenuItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addArticle = (article: Omit<BlogArticle, 'id'>): BlogArticle => {
    const created: BlogArticle = { ...article, id: `blog-${Date.now()}` };
    setArticles((prev) => [created, ...prev]);
    return created;
  };

  const updateArticle = (id: string, patch: Partial<BlogArticle>) => {
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const addReview = (review: Omit<ReviewItem, 'id'>) => {
    const created: ReviewItem = { ...review, id: `review-${Date.now()}` };
    setReviews((prev) => [created, ...prev]);
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const updateSiteConfig = (patch: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...patch }));
  };

  const resetAllToDefaults = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setArticles(INITIAL_BLOG_ARTICLES);
    setReviews(INITIAL_REVIEWS);
    setSiteConfig(INITIAL_SITE_CONFIG);
  };

  return (
    <SiteDataContext.Provider
      value={{
        menuItems,
        articles,
        reviews,
        siteConfig,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        addArticle,
        updateArticle,
        deleteArticle,
        addReview,
        deleteReview,
        updateSiteConfig,
        resetAllToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
