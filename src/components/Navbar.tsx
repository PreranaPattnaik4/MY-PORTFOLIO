import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ARTIST_PROFILE, PORTFOLIO_NAV_LANDMARKS } from '../data/creativeData';

interface NavbarProps {
  onContactClick: () => void;
}

const TOP_BAR_LINKS = [
  { label: 'Expertise', href: '#creative-expertise' },
  { label: 'AI Video', href: '#video-animation' },
  { label: 'My Projects', href: '#my-projects' },
  { label: 'My Startup', href: '#creative-projects' },
  { label: 'Artistic Journey', href: '#artistic-journey' },
];

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#181B19]/10 shadow-xs'
          : 'bg-white/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#11241C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
        >
          {ARTIST_PROFILE.shortName}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4E544F]">
          {TOP_BAR_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#11241C] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#93512E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + compact menu button on tablet/mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F4] bg-[#11241C] hover:bg-[#93512E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open full portfolio menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#11241C] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Full Portfolio Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#181B19]/10 px-6 py-6 shadow-xl max-h-[82vh] overflow-y-auto">
          <nav aria-label="Full Section Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {PORTFOLIO_NAV_LANDMARKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(`#${item.id}`)}
                className="text-left py-2.5 px-3 rounded-lg text-sm font-medium text-[#181B19] hover:bg-[#F7F7F5] hover:text-[#93512E] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onContactClick();
            }}
            className="mt-4 w-full py-3.5 px-5 text-sm font-medium text-[#FAF8F4] bg-[#11241C] hover:bg-[#93512E] rounded-lg transition-colors cursor-pointer"
          >
            Let&apos;s Connect
          </button>
        </div>
      )}
    </header>
  );
};
