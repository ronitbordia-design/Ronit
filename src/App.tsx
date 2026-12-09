import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SiteDataProvider } from './context/SiteDataContext';
import { Link, RouterProvider, useRouter } from './lib/router';
import { CafeExperiencePage } from './pages/CafeExperiencePage';
import { CoffeeLoversCornerPage } from './pages/CoffeeLoversCornerPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { JournalPage } from './pages/JournalPage';
import { MenuPage } from './pages/MenuPage';
import { OurCoffeePage } from './pages/OurCoffeePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { StudioPage } from './pages/StudioPage';

function AppRoutes() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/our-story') return <OurStoryPage />;
  if (pathname === '/menu') return <MenuPage />;
  if (pathname === '/our-coffee') return <OurCoffeePage />;
  if (pathname === '/cafe-experience') return <CafeExperiencePage />;
  if (pathname === '/coffee-lovers-corner') return <CoffeeLoversCornerPage />;
  if (pathname === '/journal') return <JournalPage />;
  if (pathname.startsWith('/journal/')) {
    const slug = pathname.replace('/journal/', '');
    return <JournalArticlePage slug={slug} />;
  }
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/studio') return <StudioPage />;

  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center space-y-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">404</p>
      <h1 className="font-display text-4xl font-semibold text-[#202A35]">Page not found</h1>
      <p className="text-sm text-[#202A35]/80">
        The corner table you are looking for has moved. Head back to our home page or browse the menu.
      </p>
      <div className="flex justify-center gap-4 pt-2">
        <Link
          to="/"
          className="rounded-lg bg-[#202A35] px-5 py-2.5 text-xs font-semibold text-[#F4D66D]"
        >
          Go Home
        </Link>
        <Link
          to="/menu"
          className="rounded-lg border border-[#202A35]/20 px-5 py-2.5 text-xs font-semibold text-[#202A35]"
        >
          View Menu
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <RouterProvider>
          <div className="flex min-h-screen flex-col bg-[#F6F0E6] text-[#202A35] overflow-x-clip">
            <Navbar />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </RouterProvider>
      </SiteDataProvider>
    </MotionConfig>
  );
}
