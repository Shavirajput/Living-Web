import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface RoleShift {
  axis: string;
  today: string;
  tomorrow: string;
}

const ROLE_SHIFTS: RoleShift[] = [
  {
    axis: 'Primary Craft',
    today: 'Interface development, layout grids & responsive breakpoints',
    tomorrow: 'Experience architecture & fluid context-adaptive surfaces',
  },
  {
    axis: 'Component Logic',
    today: 'Hand-coded state trees, hooks & reusable design-system components',
    tomorrow: 'AI orchestration, semantic intent graphs & generative UI guardrails',
  },
  {
    axis: 'Data & Integration',
    today: 'REST/GraphQL API fetching, caching & form validation',
    tomorrow: 'Real-time local-first sync, edge streams & multimodal pipelines',
  },
  {
    axis: 'Performance Discipline',
    today: 'Bundle splitting, lazy loading & Core Web Vitals tuning',
    tomorrow: 'Zero-waste edge streaming, Wasm compute & latency-masked AI UX',
  },
  {
    axis: 'Browser Frontier',
    today: 'DOM manipulation, CSS animations & standard Web APIs',
    tomorrow: 'WebGPU shaders, spatial canvases & on-device inference runtimes',
  },
];

export function DeveloperTomorrow() {
  const [focus, setFocus] = useState<'split' | 'today' | 'tomorrow'>('split');

  return (
    <section className="relative bg-[#FBFAF6] text-[#202820] py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
              Chapter VII · The Evolving Engineer
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#173E2B]">
              The Developer of Tomorrow
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#F2EFE5] border border-[#173E2B]/12 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setFocus('split')}
              className={`px-4 py-1.5 rounded-full text-xs font-tech transition-colors whitespace-nowrap ${
                focus === 'split' ? 'bg-[#173E2B] text-[#FBFAF6]' : 'text-[#667064]'
              }`}
            >
              Side by Side
            </button>
            <button
              type="button"
              onClick={() => setFocus('today')}
              className={`px-4 py-1.5 rounded-full text-xs font-tech transition-colors whitespace-nowrap ${
                focus === 'today' ? 'bg-[#173E2B] text-[#FBFAF6]' : 'text-[#667064]'
              }`}
            >
              Focus: Today
            </button>
            <button
              type="button"
              onClick={() => setFocus('tomorrow')}
              className={`px-4 py-1.5 rounded-full text-xs font-tech transition-colors whitespace-nowrap ${
                focus === 'tomorrow' ? 'bg-[#173E2B] text-[#FBFAF6]' : 'text-[#667064]'
              }`}
            >
              Focus: Tomorrow
            </button>
          </div>
        </div>

        {/* Split Composition with Organic Curved Divider */}
        <div className="relative rounded-[34px] overflow-hidden border border-[#173E2B]/12 grid grid-cols-1 lg:grid-cols-2 shadow-[0_24px_60px_rgba(23,62,43,0.08)]">
          {/* TODAY Panel */}
          <div
            className={`bg-[#F2EFE5] text-[#202820] p-8 sm:p-11 lg:p-12 transition-opacity duration-300 ${
              focus === 'tomorrow' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
                Present Craft · Today
              </span>
              <span className="font-tech text-xs text-[#667064]">Interface Builders</span>
            </div>

            <h3 className="mt-4 font-editorial text-3xl sm:text-4xl text-[#173E2B]">
              Deterministic Interfaces
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#667064]">
              Today&apos;s frontend engineer translates product specifications into responsive
              component hierarchies, resilient API layers, and tightly tuned browser bundles.
            </p>

            <ul className="mt-8 divide-y divide-[#173E2B]/12 border-t border-b border-[#173E2B]/12">
              {ROLE_SHIFTS.map((item) => (
                <li key={item.axis} className="py-4">
                  <span className="block font-tech text-[11px] uppercase tracking-[0.14em] text-[#527B50]">
                    {item.axis}
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] text-[#202820] font-medium">
                    {item.today}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* TOMORROW Panel */}
          <div
            className={`relative bg-[#173E2B] text-[#FBFAF6] p-8 sm:p-11 lg:p-12 transition-opacity duration-300 ${
              focus === 'today' ? 'opacity-45' : 'opacity-100'
            }`}
          >
            {/* Subtle organic curved transition edge on desktop */}
            <svg
              viewBox="0 0 40 400"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-0 -left-9 h-full w-10 pointer-events-none"
              aria-hidden="true"
            >
              <path d="M40,0 C8,120 8,280 40,400 L40,0 Z" fill="#173E2B" />
            </svg>

            <div className="flex items-center justify-between">
              <span className="font-tech text-xs uppercase tracking-[0.2em] text-[#A5BC85]">
                Next Horizon · Tomorrow
              </span>
              <span className="font-tech text-xs text-[#B9D9E7]">Experience Architects</span>
            </div>

            <h3 className="mt-4 font-editorial text-3xl sm:text-4xl text-[#FBFAF6]">
              Adaptive Orchestration
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#DCE5CF]/85">
              Tomorrow&apos;s frontend architect designs living systems—governing AI-assisted
              synthesis, edge performance budgets, and expressive browser-native runtimes.
            </p>

            <ul className="mt-8 divide-y divide-[#FBFAF6]/15 border-t border-b border-[#FBFAF6]/15">
              {ROLE_SHIFTS.map((item) => (
                <li key={item.axis} className="py-4">
                  <span className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.14em] text-[#A5BC85]">
                    <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
                    <span>{item.axis}</span>
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] text-[#FBFAF6] font-medium">
                    {item.tomorrow}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
