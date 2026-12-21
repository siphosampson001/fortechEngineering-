import { useState, useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Accreditations', to: '/accreditations' },
  { label: 'Contact', to: '/contact' },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#11161D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#D95D1E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 border-b border-[#D8DCE2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Fortech Engineering Home"
          >
            <BrandMark variant="dark" compact />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap shrink-0 py-1 text-[13px] font-semibold tracking-[0.04em] uppercase transition-colors duration-150 ${
                    isActive
                      ? 'text-[#D95D1E]'
                      : 'text-[#2B3543] hover:text-[#11161D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#D95D1E]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden whitespace-nowrap shrink-0 bg-[#D95D1E] px-5 py-2.5 text-[12px] font-semibold tracking-[0.05em] uppercase text-white transition-colors duration-150 hover:bg-[#B84A14] sm:inline-flex"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D8DCE2] text-[#11161D] transition-colors hover:bg-[#F5F6F8] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="border-t border-[#D8DCE2] bg-white lg:hidden"
          >
            <div className="mx-auto max-w-[1360px] divide-y divide-[#ECEEF2] px-4 py-2 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center justify-between py-3 text-sm font-semibold tracking-[0.04em] uppercase ${
                      isActive ? 'text-[#D95D1E]' : 'text-[#11161D]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <div className="py-4">
                <Link
                  to="/contact"
                  className="flex min-h-[46px] w-full items-center justify-center bg-[#D95D1E] px-5 py-3 text-xs font-semibold tracking-[0.05em] uppercase text-white hover:bg-[#B84A14]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#2B3543] bg-[#0A0E14] text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex">
                <BrandMark variant="light" />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B4BCC6]">
                {COMPANY_INFO.legalName} — a multidisciplinary engineering contractor delivering integrated mechanical, structural, civil, electrical, fabrication, and geotechnical solutions for South Africa&apos;s mining and heavy industrial sectors.
              </p>
              <p className="mt-5 text-xs font-mono text-[#7B8797]">
                BBBEE Level 1 · SANS Compliant
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-white">
                Navigation
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#B4BCC6]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="transition-colors hover:text-[#EA7336]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-white">
                Core Services
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#B4BCC6]">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.slug}`}
                      className="transition-colors hover:text-[#EA7336]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-white">
                Contact Details
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-[#B4BCC6]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D1E]" />
                  <span>{COMPANY_INFO.fullAddress}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#D95D1E]" />
                  <a
                    href={COMPANY_INFO.phonePrimaryHref}
                    className="tabular-nums transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.phonePrimary}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#7B8797]" />
                  <a
                    href={COMPANY_INFO.phoneSecondaryHref}
                    className="tabular-nums transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.phoneSecondary}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#D95D1E]" />
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="break-all transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#7B8797]" />
                  <span>{COMPANY_INFO.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#1A222C] pt-8 text-xs text-[#7B8797] sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName} All rights reserved.
            </p>
            <p>Mokopane, Limpopo, South Africa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
