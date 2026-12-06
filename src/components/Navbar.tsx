import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, PageKey } from '../data/companyData';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
}

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'about', label: 'About Us' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 20);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [currentPage]);

  const handleLinkClick = (page: PageKey) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-white/98 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm'
          : 'bg-white/94 backdrop-blur-sm border-b border-[#E2E8F0]'
      }`}
    >
      {/* Top Edge Scroll Progress Indicator */}
      <div
        className="h-[3px] w-full bg-[#E2E8F0] overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1A348A] via-[#1B75A5] to-[#4DA6D9] origin-left transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official Logo Mark + Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B75A5] rounded-lg px-1 py-1 cursor-pointer"
          >
            <span className="w-10 h-10 rounded-full overflow-hidden bg-white border border-[#E2E8F0] shrink-0 flex items-center justify-center">
              <img
                src={COMPANY_INFO.logoUrl}
                alt={`${COMPANY_INFO.name} logo`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top scale-[1.22]"
              />
            </span>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F2460] whitespace-nowrap shrink-0">
              {COMPANY_INFO.name}
            </span>
          </button>

          {/* Zone 2: Single-Row Page Links with Active Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B75A5] rounded-md px-1 ${
                    isActive
                      ? 'text-[#0F2460]'
                      : 'text-[#475569] hover:text-[#1A348A]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#1B75A5] transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA Button + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('quote')}
              aria-current={currentPage === 'quote' ? 'page' : undefined}
              className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A348A] ${
                currentPage === 'quote'
                  ? 'bg-[#EAB308] text-[#0F172A] ring-2 ring-[#1A348A] ring-offset-2 ring-offset-white'
                  : 'bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] hover:-translate-y-0.5'
              }`}
            >
              Request Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F2460] hover:bg-[#F4F7FB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B75A5]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
          {[...NAV_ITEMS, { key: 'quote' as PageKey, label: 'Request Quote' }].map(
            (item) => {
              const isActive = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left text-base font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F4F7FB] text-[#0F2460] border border-[#1B75A5]/50'
                      : 'text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0F2460]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#1B75A5]">
                      Active
                    </span>
                  )}
                </button>
              );
            }
          )}
          <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick('quote')}
              className="w-full py-3 px-4 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm text-center cursor-pointer transition-colors"
            >
              Request Quote via WhatsApp
            </button>
            <a
              href={`tel:${COMPANY_INFO.phoneTel}`}
              className="w-full py-3 px-4 rounded-lg border border-[#E2E8F0] text-[#0F2460] font-semibold text-sm text-center tabular-nums hover:bg-[#F4F7FB] transition-colors"
            >
              Call {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
