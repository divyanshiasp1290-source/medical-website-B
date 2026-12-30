import { useState, useEffect } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  Link,
} from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  UserCheck,
  Pill,
  Boxes,
  History,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ChevronRight,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { AdminLogo } from './AdminLogo';
import { ToastBanner, ConfirmDialog } from './AdminUI';
import { usePharmacyStore } from '../../context/PharmacyStoreContext';

const SIDEBAR_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/pharmacy', label: 'Pharmacy Profile', icon: Building2 },
  { to: '/admin/pharmacist', label: 'Pharmacist Management', icon: UserCheck },
  { to: '/admin/medicines', label: 'Medicine Management', icon: Pill },
  { to: '/admin/stock', label: 'Stock Management', icon: Boxes },
  { to: '/admin/stock-history', label: 'Stock History', icon: History },
];

const ROUTE_META = {
  '/admin': { title: 'Dashboard', crumb: 'Overview', showSearch: true },
  '/admin/pharmacy': {
    title: 'Pharmacy Profile',
    crumb: 'Pharmacy Profile',
    showSearch: false,
  },
  '/admin/pharmacist': {
    title: 'Pharmacist Management',
    crumb: 'Pharmacist Management',
    showSearch: false,
  },
  '/admin/medicines': {
    title: 'Medicine Management',
    crumb: 'Medicine Management',
    showSearch: true,
  },
  '/admin/stock': {
    title: 'Stock Management',
    crumb: 'Stock Management',
    showSearch: true,
  },
  '/admin/stock-history': {
    title: 'Stock History',
    crumb: 'Stock History',
    showSearch: true,
  },
};

export function AdminLayout() {
  const { pharmacyProfile, stats, toast, dismissToast } = usePharmacyStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [logoutOpen, setLogoutOpen] = useState(false);

  const meta = ROUTE_META[location.pathname] || ROUTE_META['/admin'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const handleHeaderSearchSubmit = (e) => {
    e.preventDefault();
    const q = headerSearch.trim();
    if (!q) return;
    const target =
      location.pathname === '/admin/stock-history'
        ? `/admin/stock-history?q=${encodeURIComponent(q)}`
        : location.pathname === '/admin/stock'
        ? `/admin/stock?q=${encodeURIComponent(q)}`
        : `/admin/medicines?q=${encodeURIComponent(q)}`;
    navigate(target);
    setHeaderSearch('');
  };

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#25233A]/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#EAE6F6] bg-white transition-all duration-200 lg:sticky lg:top-0 lg:z-30 lg:h-screen ${
          collapsed ? 'lg:w-[82px]' : 'lg:w-[264px]'
        } ${
          mobileOpen
            ? 'w-[270px] translate-x-0 shadow-2xl'
            : 'w-[270px] -translate-x-full lg:translate-x-0'
        }`}
        aria-label="Admin sidebar navigation"
      >
        {/* Brand */}
        <div
          className={`flex h-[74px] items-center border-b border-[#F0EDF8] px-5 ${
            collapsed ? 'lg:justify-center lg:px-2' : 'justify-between'
          }`}
        >
          {pharmacyProfile.logo && !collapsed ? (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <img
                src={pharmacyProfile.logo}
                alt={pharmacyProfile.name}
                className="h-9 w-9 rounded-xl border border-[#EAE6F6] object-cover"
              />
              <span className="flex flex-col leading-none">
                <span className="truncate text-base font-extrabold text-royal-purple">
                  {pharmacyProfile.name}
                </span>
                <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Admin Console
                </span>
              </span>
            </Link>
          ) : (
            <AdminLogo
              compact={collapsed}
              onClick={() => setMobileOpen(false)}
            />
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-lavender-soft text-royal-purple lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {!collapsed && (
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
              Modules
            </p>
          )}
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const alertCount =
              item.to === '/admin/stock' ? stats.requiringUpdates : 0;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                    collapsed ? 'lg:justify-center lg:px-0' : ''
                  } ${
                    isActive
                      ? 'bg-royal-purple text-white shadow-[0_8px_20px_-8px_rgba(81,53,139,0.5)]'
                      : 'text-ink-muted hover:bg-lavender-soft hover:text-royal-purple'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        isActive
                          ? 'text-white'
                          : 'text-ink-soft group-hover:text-royal-purple'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`flex-1 truncate ${
                        collapsed ? 'lg:hidden' : ''
                      }`}
                    >
                      {item.label}
                    </span>
                    {alertCount > 0 && !collapsed && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-peach text-[#B53D3E]'
                        }`}
                      >
                        {alertCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#F0EDF8] p-3">
          <Link
            to="/"
            className={`flex items-center justify-center gap-2 rounded-2xl border border-[#EAE6F6] bg-white px-3 py-2.5 text-xs font-bold text-ink-muted transition-colors hover:bg-mint-soft hover:text-[#0E6B66] ${
              collapsed ? 'lg:px-0' : ''
            }`}
            title="Open Public Website Preview"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className={collapsed ? 'lg:hidden' : ''}>
              View Public Website
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-[74px] items-center justify-between gap-3 border-b border-[#EAE6F6] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender-soft text-royal-purple lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EAE6F6] bg-white text-ink-muted transition-colors hover:bg-lavender-soft hover:text-royal-purple lg:inline-flex"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[11px] font-semibold text-ink-soft">
                <Link to="/admin" className="hover:text-royal-purple">
                  Admin
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <span className="truncate text-royal-purple">{meta.crumb}</span>
              </div>
              <h1 className="truncate text-base font-extrabold tracking-tight text-ink sm:text-lg">
                {meta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {meta.showSearch && (
              <form
                onSubmit={handleHeaderSearchSubmit}
                className="relative hidden md:block"
              >
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={headerSearch}
                  onChange={(e) => setHeaderSearch(e.target.value)}
                  placeholder={
                    location.pathname === '/admin/stock-history'
                      ? 'Search stock history...'
                      : 'Search medicines...'
                  }
                  className="w-52 rounded-full border border-[#EAE6F6] bg-canvas py-2 pl-9 pr-4 text-xs font-medium text-ink placeholder:text-ink-soft transition-all focus:w-64 focus:border-royal-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender"
                  aria-label="Quick search"
                />
              </form>
            )}

            {/* Admin Profile + Logout UI */}
            <div className="flex items-center gap-2 rounded-full border border-[#EAE6F6] bg-canvas py-1 pl-1.5 pr-2">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-royal-purple text-xs font-extrabold text-white"
                aria-hidden="true"
              >
                VR
              </span>
              <span className="hidden pr-1 leading-tight sm:block">
                <span className="block text-xs font-extrabold text-ink">
                  Admin
                </span>
                <span className="block text-[10px] font-semibold text-ink-soft">
                  Demo Session
                </span>
              </span>
              <button
                type="button"
                onClick={() => setLogoutOpen(true)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-muted shadow-sm transition-colors hover:bg-peach hover:text-[#B53D3E]"
                aria-label="Logout"
                title="Sign out to public site"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        <footer className="border-t border-[#F0EDF8] px-4 py-3.5 text-center text-[11px] font-medium text-ink-soft sm:px-6">
          {pharmacyProfile.name} Admin Panel &bull; Frontend UI using shared
          session state (no backend connected)
        </footer>
      </div>

      <ConfirmDialog
        open={logoutOpen}
        title="Exit Admin Panel"
        message="This is a frontend-only UI preview with no authentication backend. Would you like to return to the public VelaRx Pharmacy website?"
        confirmLabel="Go to Public Website"
        tone="primary"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          navigate('/');
        }}
      />

      <ToastBanner toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
