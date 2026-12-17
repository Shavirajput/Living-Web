import { ArrowRight, ArrowUp } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/livingWebData';

const SECTION_LINKS = [
  { label: '01 · Invisible Architecture', href: '#architecture' },
  { label: '02 · Browser Rendering Pipeline', href: '#performance' },
  { label: '03 · Interactive Performance Lab', href: '#performance-lab' },
  { label: '04 · Connected Ecosystem Map', href: '#ecosystem' },
  { label: '05 · Five Eras of the Web', href: '#evolution' },
  { label: '06 · Horizon & Future Trajectory', href: '#future' },
  { label: '07 · Skills Ecosystem', href: '#skills' },
];

const TECH_REFERENCES = [
  'Core Web Vitals (LCP · INP · CLS)',
  'React & Server Components',
  'TypeScript & Vite',
  'Tailwind CSS Design Tokens',
  'WebAssembly & Edge Runtimes',
  'WCAG AA/AAA Accessibility',
];

export function ClosingAndFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 13: Panoramic Closing Manifesto */}
      <section className="relative w-full overflow-hidden bg-[#173E2B] text-[#FBFAF6]">
        <div className="relative min-h-[560px] sm:min-h-[640px] flex items-center">
          <img
            src={GENERATED_ASSETS.closingCanopy}
            alt="Panoramic emerald forest canopy bathed in warm golden-hour sunlight"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F2B1D]/92 via-[#173E2B]/72 to-[#0F2B1D]/45"
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 py-24 sm:py-32">
            <div className="max-w-3xl">
              <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#DCE5CF]">
                Manifesto · The Living Web
              </p>

              <h2 className="mt-5 font-editorial text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.06] font-medium text-[#FBFAF6]">
                Build better experiences.
                <br />
                <span className="italic font-normal text-[#DCE5CF]">Engineer a better web.</span>
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#F2EFE5]/90 max-w-xl">
                The future of frontend development belongs to those who understand that great
                digital experiences are not just designed. They are engineered.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#future"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FBFAF6] text-[#173E2B] text-sm font-medium tracking-wide hover:bg-[#DCE5CF] transition-colors whitespace-nowrap"
                >
                  <span>Explore What Comes Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#performance-lab"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FBFAF6]/35 bg-[#0F2B1D]/45 backdrop-blur-md text-[#FBFAF6] text-sm font-medium tracking-wide hover:bg-[#FBFAF6]/15 transition-colors whitespace-nowrap"
                >
                  Revisit Performance Lab
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Editorial Footer */}
      <footer className="bg-[#0F2B1D] text-[#F2EFE5] border-t border-[#FBFAF6]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Project Identity */}
            <div className="md:col-span-4 space-y-4">
              <a href="#top" className="font-editorial text-2xl font-medium text-[#FBFAF6] block">
                The Living Web
              </a>
              <p className="text-sm leading-relaxed text-[#DCE5CF]/78 max-w-sm">
                An interactive editorial publication examining how frontend architecture, browser
                rendering physics, and emerging runtimes shape human experience across the web.
              </p>
            </div>

            {/* Section Navigation */}
            <div className="md:col-span-4">
              <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[#A5BC85] mb-4">
                Chapters &amp; Exhibits
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SECTION_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#F2EFE5]/80 hover:text-[#FBFAF6] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology References & About */}
            <div className="md:col-span-4 space-y-6">
              <div>
                <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[#A5BC85] mb-4">
                  Technical References
                </h3>
                <ul className="space-y-2 text-sm text-[#F2EFE5]/80">
                  {TECH_REFERENCES.map((ref) => (
                    <li key={ref}>{ref}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#FBFAF6]/12">
                <p className="text-xs leading-relaxed text-[#DCE5CF]/70">
                  About the experience: Built with semantic HTML, Playfair Display, Inter, Space
                  Grotesk, Recharts, and reduced-motion-aware Framer Motion choreography.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-[#FBFAF6]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs font-tech text-[#DCE5CF]/65">
              The Living Web · Frontend Engineering &amp; Performance Publication
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FBFAF6]/20 text-xs font-tech uppercase tracking-[0.14em] text-[#FBFAF6] hover:bg-[#FBFAF6] hover:text-[#0F2B1D] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
