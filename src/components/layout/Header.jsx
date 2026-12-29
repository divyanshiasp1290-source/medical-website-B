import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Logo } from '../common/Logo';
import { pharmacyConfig } from '../../config/pharmacyConfig';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/medicines', label: 'Medicines' },
  { to: '/about', label: 'About Us' },
  { to: '/licence', label: 'Licence & Pharmacist' },
];

export function Header() {
  const [openOnPath, setOpenOnPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuOpen = openOnPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'shadow-[0_6px_24px_-12px_rgba(37,35,58,0.16)]'
          : 'border-b border-[#EFEDF8]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo showSub />

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-lavender text-royal-purple'
                    : 'text-ink-muted hover:bg-lavender-soft hover:text-royal-purple'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 ${
                isActive
                  ? 'bg-deep-purple ring-4 ring-lavender shadow-[0_8px_20px_-6px_rgba(57,37,104,0.5)]'
                  : 'bg-royal-purple shadow-[0_8px_20px_-6px_rgba(81,53,139,0.45)] hover:bg-deep-purple'
              }`
            }
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Contact Us
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpenOnPath(menuOpen ? null : location.pathname)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-soft text-royal-purple transition-colors hover:bg-lavender lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-[#EFEDF8] bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpenOnPath(null)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-lavender text-royal-purple'
                      : 'text-ink hover:bg-lavender-soft'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#EFEDF8] pt-4">
            <NavLink
              to="/contact"
              onClick={() => setOpenOnPath(null)}
              className={({ isActive }) =>
                `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors ${
                  isActive
                    ? 'bg-deep-purple ring-4 ring-lavender'
                    : 'bg-royal-purple hover:bg-deep-purple'
                }`
              }
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </NavLink>
            <p className="text-center text-xs font-medium text-ink-soft">
              {pharmacyConfig.shortHours}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
