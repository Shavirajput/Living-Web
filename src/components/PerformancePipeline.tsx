import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Cpu, Sparkles } from 'lucide-react';
import {
  GENERATED_ASSETS,
  OPTIMIZATION_DISCIPLINES,
  RENDERING_PIPELINE,
} from '../data/livingWebData';
import { EditorialImage } from './EditorialImage';

export function PerformancePipeline() {
  const [activeStageId, setActiveStageId] = useState<string>(RENDERING_PIPELINE[0].id);
  const [activeDisciplineId, setActiveDisciplineId] = useState<string>(
    OPTIMIZATION_DISCIPLINES[0].id
  );

  const activeStage =
    RENDERING_PIPELINE.find((s) => s.id === activeStageId) ?? RENDERING_PIPELINE[0];
  const activeDiscipline =
    OPTIMIZATION_DISCIPLINES.find((d) => d.id === activeDisciplineId) ??
    OPTIMIZATION_DISCIPLINES[0];

  return (
    <section id="performance" className="relative bg-[#173E2B] text-[#FBFAF6] overflow-hidden">
      {/* Curved top transition from Cream into Forest Green */}
      <div className="w-full overflow-hidden leading-none bg-[#F2EFE5]">
        <svg
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 lg:h-18 block"
          aria-hidden="true"
        >
          <path
            d="M0,18 C420,86 980,-10 1440,56 L1440,76 L0,76 Z"
            fill="#173E2B"
          />
        </svg>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
        {/* Top Editorial Header + Visual Cascade Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#A5BC85]">
              Chapter II · Critical Rendering Path
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] font-medium text-[#FBFAF6]">
              Performance is not a feature.
              <br />
              <span className="italic font-normal text-[#DCE5CF]">It&apos;s an experience.</span>
            </h2>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#F2EFE5]/85 max-w-xl">
              Before a single word can be read, the browser transforms raw network bytes into a
              living tree of geometry and GPU layers. Respecting every millisecond of this cascade
              separates fluid digital craft from sluggish software.
            </p>

            {/* Technical Annotations Strip */}
            <dl className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#FBFAF6]/15 max-w-lg">
              <div>
                <dt className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#A5BC85]">
                  Stages
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#FBFAF6] tabular-nums">7 Steps</dd>
              </div>
              <div>
                <dt className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#A5BC85]">
                  60 fps Budget
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#FBFAF6] tabular-nums">
                  16.6 ms
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#A5BC85]">
                  Long Task Cap
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#FBFAF6] tabular-nums">
                  &lt; 50 ms
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <EditorialImage
                src={GENERATED_ASSETS.renderingStream}
                alt="Seven moss-covered stone cascades with luminous water flowing smoothly through a misty forest"
                className="rounded-[32px] lg:rounded-tl-[120px] lg:rounded-br-[120px] aspect-[16/10] shadow-[0_24px_60px_rgba(0,0,0,0.3)] border border-[#FBFAF6]/12"
                imgClassName="hover:scale-[1.03]"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-[#DCE5CF]/75 font-tech">
                <span>Fig. 02 — Structured cascade from network stream to composited light</span>
                <span className="tabular-nums">Pipeline Depth · 01 → 07</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 7-Stage Browser Rendering Process */}
        <div className="mt-16 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-tech text-xs uppercase tracking-[0.18em] text-[#A5BC85]">
                Interactive Rendering Cascade
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl text-[#FBFAF6]">
                Inspect each step from bytes to pixels
              </h3>
            </div>
            <p className="text-xs text-[#DCE5CF]/80 font-tech">
              Select any stage below to examine its thread cost and optimization strategy
            </p>
          </div>

          {/* Horizontal Process Stepper */}
          <div
            role="tablist"
            aria-label="Browser rendering pipeline stages"
            className="flex items-stretch gap-2 overflow-x-auto editorial-scroll pb-3"
          >
            {RENDERING_PIPELINE.map((stage, idx) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <div key={stage.id} className="flex items-center shrink-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`group text-left px-4 py-3.5 rounded-[18px] border transition-all duration-200 min-w-[144px] ${
                      isSelected
                        ? 'bg-[#FBFAF6] text-[#173E2B] border-[#FBFAF6] shadow-[0_12px_30px_rgba(0,0,0,0.22)]'
                        : 'bg-[#0F2B1D]/65 text-[#F2EFE5] border-[#FBFAF6]/15 hover:border-[#A5BC85]/60 hover:bg-[#0F2B1D]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-tech text-[11px] tracking-[0.16em] tabular-nums ${
                          isSelected ? 'text-[#527B50]' : 'text-[#A5BC85]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span
                        className={`font-tech text-[11px] tabular-nums ${
                          isSelected ? 'text-[#667064]' : 'text-[#DCE5CF]/65'
                        }`}
                      >
                        {stage.typicalCost}
                      </span>
                    </div>
                    <div className="mt-1.5 font-editorial text-lg font-medium whitespace-nowrap">
                      {stage.name}
                    </div>
                  </button>

                  {idx < RENDERING_PIPELINE.length - 1 && (
                    <ArrowRight
                      className="w-4 h-4 mx-1.5 text-[#A5BC85]/65 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Stage Detailed Annotation Panel */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="mt-4 rounded-[26px] bg-[#0F2B1D]/85 border border-[#FBFAF6]/15 p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-tech text-[#A5BC85] tracking-[0.14em] uppercase">
                  <span>Stage {activeStage.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStage.thread}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeStage.typicalCost}</span>
                </div>
                <h4 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#FBFAF6]">
                  {activeStage.name}
                </h4>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F2EFE5]/85">
                  {activeStage.summary}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 lg:pt-0 lg:border-l lg:border-[#FBFAF6]/12 lg:pl-8">
                <div>
                  <div className="flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] text-[#A5BC85]">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                    <span>Engineering Optimization</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FBFAF6]/90">
                    {activeStage.optimization}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] text-[#B9D9E7]">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Living System Parallel</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#DCE5CF]/85 italic font-editorial text-base">
                    {activeStage.botanicalAnalogy}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 9 Performance Disciplines Field Guide (Asymmetric Index + Deep-Dive Reader) */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-[#FBFAF6]/15">
          <div className="max-w-2xl mb-10">
            <p className="font-tech text-xs uppercase tracking-[0.18em] text-[#A5BC85]">
              Nine Pillars of Execution
            </p>
            <h3 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#FBFAF6]">
              Where every millisecond is won or lost
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Selector Column */}
            <div className="lg:col-span-6 divide-y divide-[#FBFAF6]/12 border-t border-b border-[#FBFAF6]/12">
              {OPTIMIZATION_DISCIPLINES.map((item) => {
                const isSelected = item.id === activeDiscipline.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDisciplineId(item.id)}
                    className={`w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors ${
                      isSelected
                        ? 'bg-[#FBFAF6]/10 text-[#FBFAF6]'
                        : 'text-[#DCE5CF]/80 hover:bg-[#FBFAF6]/5 hover:text-[#FBFAF6]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-tech text-xs text-[#A5BC85] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <span className="font-editorial text-lg sm:text-xl truncate">
                        {item.title}
                      </span>
                    </div>
                    <span className="hidden sm:inline-block font-tech text-[11px] uppercase tracking-[0.14em] text-[#A5BC85] shrink-0">
                      {isSelected ? 'Viewing' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Deep-Dive Architectural Note */}
            <motion.div
              key={activeDiscipline.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:col-span-6 rounded-[28px] bg-[#F2EFE5] text-[#202820] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] lg:sticky lg:top-24"
            >
              <div className="flex items-center justify-between gap-4 text-xs font-tech text-[#527B50] uppercase tracking-[0.16em]">
                <span>Discipline {activeDiscipline.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDiscipline.lever}</span>
              </div>

              <h4 className="mt-4 font-editorial text-2xl sm:text-3xl text-[#173E2B] leading-snug">
                {activeDiscipline.title}
              </h4>

              <p className="mt-4 text-base leading-[1.75] text-[#202820]/88">
                {activeDiscipline.detail}
              </p>

              <div className="mt-8 pt-6 border-t border-[#173E2B]/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#173E2B]">
                  <Layers className="w-4 h-4 text-[#527B50]" aria-hidden="true" />
                  <span>Observed Engineering Outcome</span>
                </div>
                <span className="font-tech text-sm font-semibold text-[#173E2B] tabular-nums">
                  {activeDiscipline.impactMetric}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Curved bottom transition back to Warm Cream */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 lg:h-16 block"
          aria-hidden="true"
        >
          <path
            d="M0,32 C380,-10 920,86 1440,26 L1440,72 L0,72 Z"
            fill="#F2EFE5"
          />
        </svg>
      </div>
    </section>
  );
}
