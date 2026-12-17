import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WEB_ERAS, type WebEra } from '../data/livingWebData';
import { EditorialImage } from './EditorialImage';

function EraVisualPlate({ era }: { era: WebEra }) {
  return (
    <div className="relative rounded-[22px] overflow-hidden">
      <EditorialImage
        src={era.imageSrc}
        alt={era.imageAlt}
        className="w-full h-56 sm:h-64 rounded-[22px]"
        imgClassName="group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F2B1D]/55 to-transparent"
      />
      <span className="pointer-events-none absolute bottom-3 right-4 font-tech text-[11px] uppercase tracking-[0.16em] text-[#FBFAF6]/95 tabular-nums">
        {era.years}
      </span>
    </div>
  );
}

export function EvolutionTimeline() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeEraIndex, setActiveEraIndex] = useState(0);

  const scrollToEra = (index: number) => {
    const clamped = Math.max(0, Math.min(WEB_ERAS.length - 1, index));
    setActiveEraIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const targetCard = rail.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <section
      id="evolution"
      className="relative bg-[#F2EFE5] text-[#202820] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header & Stepper Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
              Chapter V · Five Eras of Craft
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#173E2B]">
              From the first page to intelligent experiences.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToEra(activeEraIndex - 1)}
              disabled={activeEraIndex === 0}
              aria-label="Previous web era"
              className="w-11 h-11 rounded-full border border-[#173E2B]/20 bg-[#FBFAF6] flex items-center justify-center text-[#173E2B] hover:bg-[#173E2B] hover:text-[#FBFAF6] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToEra(activeEraIndex + 1)}
              disabled={activeEraIndex === WEB_ERAS.length - 1}
              aria-label="Next web era"
              className="w-11 h-11 rounded-full border border-[#173E2B]/20 bg-[#FBFAF6] flex items-center justify-center text-[#173E2B] hover:bg-[#173E2B] hover:text-[#FBFAF6] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Era Quick Jump Rail */}
        <div
          className="flex items-center gap-2 overflow-x-auto editorial-scroll pb-4 mb-8 border-b border-[#173E2B]/12"
          role="tablist"
          aria-label="Web evolution eras"
        >
          {WEB_ERAS.map((era, idx) => {
            const active = idx === activeEraIndex;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => scrollToEra(idx)}
                className={`px-4 py-2 rounded-full text-xs font-tech tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#173E2B] text-[#FBFAF6]'
                    : 'text-[#667064] hover:text-[#173E2B] hover:bg-[#DCE5CF]/50'
                }`}
              >
                {era.eraNumber} · {era.title}
              </button>
            );
          })}
        </div>

        {/* Horizontal Interactive Timeline Track */}
        <div
          ref={railRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory editorial-scroll pb-6"
        >
          {WEB_ERAS.map((era, idx) => {
            const isActive = idx === activeEraIndex;
            return (
              <article
                key={era.id}
                onClick={() => setActiveEraIndex(idx)}
                className={`group snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[470px] rounded-[28px] bg-[#FBFAF6] border transition-all duration-300 p-5 sm:p-6 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'border-[#173E2B] shadow-[0_20px_50px_rgba(23,62,43,0.1)]'
                    : 'border-[#173E2B]/12 hover:border-[#527B50]'
                }`}
              >
                <div>
                  <EraVisualPlate era={era} />

                  <div className="mt-6 flex items-center justify-between text-xs font-tech text-[#527B50] uppercase tracking-[0.16em]">
                    <span>{era.eraNumber}</span>
                    <span className="tabular-nums">{era.years}</span>
                  </div>

                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#173E2B]">
                    {era.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-[#527B50]">{era.tagline}</p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#202820]/85">
                    {era.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#173E2B]/10 space-y-1.5">
                  <p className="font-tech text-[11px] text-[#667064]">{era.architecture}</p>
                  <p className="text-xs text-[#173E2B] font-medium">{era.milestone}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
