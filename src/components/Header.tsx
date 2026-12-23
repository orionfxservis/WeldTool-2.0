import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import type { RouteName } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentRoute: RouteName;
  activeSection?: RouteName;
  quoteCount: number;
  compareCount: number;
  onNavigate: (route: RouteName, param?: string) => void;
  onOpenQuoteDrawer: () => void;
  onOpenCompare: () => void;
  onOpenAssistant: () => void;
}

const NAV_LINKS: { label: string; route: RouteName; param?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Products', route: 'categories' },
  { label: 'Shop', route: 'products' },
  { label: 'Line Card', route: 'line-card' },
  { label: 'About Us', route: 'about' },
  { label: 'Product Data Sheets', route: 'resources', param: 'tab:docs' },
  { label: 'Contact Us', route: 'contact' },
];

export function Header({
  currentRoute,
  activeSection,
  quoteCount,
  compareCount,
  onNavigate,
  onOpenQuoteDrawer,
  onOpenCompare,
  onOpenAssistant,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (route: RouteName, param?: string) => {
    setMobileOpen(false);
    onNavigate(route, param);
  };

  const isLinkActive = (route: RouteName) => {
    if (currentRoute === 'home' && activeSection) {
      return activeSection === route;
    }
    if (route === 'products' && currentRoute === 'product') return true;
    return currentRoute === route;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#10243A]/98 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
          aria-label="WeldTool 2.0 Home"
        >
          <BrandMark light />
        </button>

        {/* Zone 2: Exact requested navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.route);
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => go(link.route, link.param)}
                className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#F28C28]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F28C28] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => (quoteCount > 0 ? onOpenQuoteDrawer() : go('quote'))}
            className="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[13.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white whitespace-nowrap shrink-0 tabular-nums"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            {quoteCount > 0 ? `Quote (${quoteCount})` : 'Request a Quote'}
          </button>
        </div>

        {/* Mobile / tablet menu control */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-white hover:bg-white/10 min-h-[44px] min-w-[44px]"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile & Tablet Navigation Panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B1929]">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-[1280px] px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.route);
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => go(link.route, link.param)}
                  className={`min-h-[44px] px-3 py-2 text-left text-[15px] font-medium rounded-md ${
                    active
                      ? 'text-[#F28C28] bg-white/5'
                      : 'text-slate-100 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => go('industries')}
              className={`min-h-[44px] px-3 py-2 text-left text-[15px] font-medium rounded-md ${
                currentRoute === 'industries'
                  ? 'text-[#F28C28] bg-white/5'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Industries Served
            </button>
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAssistant();
                }}
                className="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-medium text-slate-100 rounded-md border border-white/20 hover:bg-white/10"
              >
                AI Material Assistant (Demo)
              </button>
              {compareCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCompare();
                  }}
                  className="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-medium text-slate-100 rounded-md bg-[#244B68] hover:bg-[#1B3B52] tabular-nums"
                >
                  Compare Selected ({compareCount})
                </button>
              )}
              <button
                type="button"
                onClick={() => go('quote')}
                className="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0B1929] rounded-md bg-[#F28C28] hover:bg-[#DC7716] hover:text-white tabular-nums"
              >
                {quoteCount > 0 ? `Request a Quote (${quoteCount})` : 'Request a Quote'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
