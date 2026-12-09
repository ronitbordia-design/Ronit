import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our Coffee', to: '/our-coffee' },
  { label: 'Café Experience', to: '/cafe-experience' },
  { label: 'Journal', to: '/journal' },
];

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#202A35]/10 bg-[#F6F0E6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#202A35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202A35]"
        >
          DAYBREAK SOCIAL
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202A35] ${
                  active
                    ? 'text-[#202A35] font-semibold'
                    : 'text-[#202A35]/75 hover:text-[#202A35]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E56A4F]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action on desktop + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#202A35] px-4 py-2 text-xs font-semibold text-[#F6F0E6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E56A4F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A35]"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#202A35]/15 text-[#202A35] hover:bg-[#EAE1D3]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#202A35]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#202A35]/10 bg-[#FBF8F3] px-4 py-4 sm:px-6"
        >
          <div className="flex flex-col gap-1">
            {[
              ...NAV_LINKS,
              { label: "Coffee Lover's Corner", to: '/coffee-lovers-corner' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F4D66D]/45 text-[#202A35] font-semibold'
                      : 'text-[#202A35]/80 hover:bg-[#EAE1D3]/60 hover:text-[#202A35]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs font-medium text-[#C84D33]">Current</span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
