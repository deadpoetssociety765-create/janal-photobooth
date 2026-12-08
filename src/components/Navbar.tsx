import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onVisitClick: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  onNavigate: (targetId: string) => void;
}

const NAV_LINKS = [
  { label: 'Booths', href: '#booths' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onVisitClick, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-black/10 bg-[#FAFAFA]/95 text-[#050505]'
            : 'bg-transparent text-white'
        }`}
      >
        {/* Strict 3-Zone Top Bar Contract: Brand wordmark — 5 nav links — 1 primary action */}
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-8 px-5 sm:h-16 sm:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-[0.14em] transition-colors sm:text-[26px]"
          >
            JANNAL
          </a>

          {/* Zone 2: Clean single-line typography nav links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`group relative shrink-0 whitespace-nowrap text-sm font-medium tracking-[0.04em] transition-colors ${
                  scrolled ? 'text-[#050505]/80 hover:text-[#BD2734]' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute right-0 -bottom-1 left-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#BD2734]' : 'bg-white'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#find-us"
              onClick={(e) => {
                e.preventDefault();
                onVisitClick(e);
              }}
              className={`shrink-0 whitespace-nowrap rounded-full border-2 px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-all duration-200 ${
                scrolled
                  ? 'border-[#BD2734] bg-[#BD2734] text-white hover:bg-transparent hover:text-[#BD2734]'
                  : 'border-white bg-white text-[#BD2734] hover:bg-[#BD2734] hover:border-[#BD2734] hover:text-white'
              }`}
              data-magnetic="true"
            >
              Visit Us at EA
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden focus-visible:outline-2 focus-visible:outline-[#BD2734]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Crimson Slide Drawer matching justmarriedbooth.com mobile overlay */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#BD2734] text-white transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${
          mobileOpen ? 'translate-y-0 pointer-events-auto' : '-translate-y-full pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-6 px-6 text-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display text-4xl font-normal tracking-wide text-white transition-opacity hover:opacity-75"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#find-us"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onVisitClick(e);
            }}
            className="mt-4 rounded-full border-2 border-white bg-white px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#BD2734] uppercase"
          >
            Visit Us at EA
          </a>
        </nav>
      </div>
    </>
  );
}
