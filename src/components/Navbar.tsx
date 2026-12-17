import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Performance', href: '#performance' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Evolution', href: '#evolution' },
  { label: 'Future', href: '#future' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBFAF6]/92 backdrop-blur-md border-b border-[#173E2B]/10 text-[#173E2B] shadow-[0_4px_24px_rgba(23,62,43,0.06)]'
          : 'bg-gradient-to-b from-[#0F2B1D]/70 to-transparent text-[#FBFAF6]'
      }`}
    >
      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#A5BC85] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl tracking-tight font-semibold whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          The Living Web
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left ${
                scrolled
                  ? 'text-[#202820]/80 hover:text-[#173E2B] after:bg-[#173E2B]'
                  : 'text-[#FBFAF6]/85 hover:text-white after:bg-[#A5BC85]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#performance-lab"
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-tech font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 ${
              scrolled
                ? 'bg-[#173E2B] text-[#FBFAF6] hover:bg-[#527B50]'
                : 'bg-[#FBFAF6] text-[#173E2B] hover:bg-[#DCE5CF]'
            }`}
          >
            Performance Lab
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors hover:bg-black/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FBFAF6] text-[#202820] border-t border-[#173E2B]/10 px-6 py-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium border-b border-[#173E2B]/8 hover:text-[#173E2B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#performance-lab"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#173E2B] text-[#FBFAF6] text-sm font-tech font-medium"
            >
              Open Performance Lab
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
