import { useSiteData } from '../context/SiteDataContext';
import { Link } from '../lib/router';

export function Footer() {
  const { siteConfig } = useSiteData();

  return (
    <footer className="border-t border-[#202A35]/15 bg-[#202A35] text-[#F6F0E6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="font-display text-2xl font-bold tracking-tight text-[#F4D66D]">
              DAYBREAK SOCIAL
            </Link>
            <p className="text-xs font-medium tracking-widest text-[#F6F0E6]/75 uppercase">
              ALL-DAY BRUNCH · SIGNATURE DRINKS · GOOD COMPANY
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#F6F0E6]/80">
              Your sunny corner of the everyday. A contemporary all-day café built around bright mornings,
              thoughtful coffee craft, bakery favourites, and easy social connection.
            </p>
            <p className="text-xs text-[#9BAA8A]">
              #Coffee · #BrunchCulture · #DaybreakSocial · #AllDayCafe
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#F4D66D]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F6F0E6]/85">
              <li>
                <Link to="/menu" className="hover:text-[#F4D66D] transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#F4D66D] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/our-coffee" className="hover:text-[#F4D66D] transition-colors">
                  Our Coffee
                </Link>
              </li>
              <li>
                <Link to="/cafe-experience" className="hover:text-[#F4D66D] transition-colors">
                  Café Experience
                </Link>
              </li>
              <li>
                <Link to="/coffee-lovers-corner" className="hover:text-[#F4D66D] transition-colors">
                  Coffee Lover&apos;s Corner
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-[#F4D66D] transition-colors">
                  Journal / Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Editable Business Placeholders & Owner Studio */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#F4D66D]">
              Visit &amp; Contact
            </h2>
            <dl className="space-y-2.5 text-sm text-[#F6F0E6]/85">
              <div>
                <dt className="text-xs text-[#F6F0E6]/55">Address</dt>
                <dd>{siteConfig.addressLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#F6F0E6]/55">Hours</dt>
                <dd>{siteConfig.hoursLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#F6F0E6]/55">Contact</dt>
                <dd>
                  {siteConfig.emailLabel} · {siteConfig.phoneLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#F6F0E6]/55">Instagram</dt>
                <dd>
                  {siteConfig.instagramUrl ? (
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-[#F4D66D]/60 hover:text-[#F4D66D]"
                    >
                      {siteConfig.instagramHandle}
                    </a>
                  ) : (
                    <span>{siteConfig.instagramHandle}</span>
                  )}
                </dd>
              </div>
            </dl>
            <div className="pt-2">
              <Link
                to="/studio"
                className="inline-flex items-center text-xs font-medium text-[#F4D66D] underline underline-offset-4 hover:text-white transition-colors"
              >
                Open Owner Content Studio (Menu, Journal &amp; Details)
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F6F0E6]/15 pt-6 text-xs text-[#F6F0E6]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DAYBREAK SOCIAL. Good days start around the table.</p>
          <p>
            Proposed menu items, illustrative visuals, and sample guest notes remain editable placeholders until confirmed by the owner.
          </p>
        </div>
      </div>
    </footer>
  );
}
