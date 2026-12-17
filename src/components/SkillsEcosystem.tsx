import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/livingWebData';

export function SkillsEcosystem() {
  const [activeId, setActiveId] = useState<string>(SKILL_DOMAINS[0].id);
  const activeDomain = SKILL_DOMAINS.find((d) => d.id === activeId) ?? SKILL_DOMAINS[0];

  return (
    <section
      id="skills"
      className="relative bg-[#F2EFE5] text-[#202820] py-20 sm:py-28 lg:py-32 border-t border-[#173E2B]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
            Chapter VIII · Craft &amp; Capability
          </p>
          <h2 className="mt-3 font-editorial text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#173E2B]">
            Build the skills that build the future.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#667064]">
            Lasting frontend mastery grows outward from browser fundamentals—pairing structural
            engineering and Core Web Vitals rigor with human-centered design and emerging runtimes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Cols: Interactive Botanical-Ring Domain Selector */}
          <div className="lg:col-span-5">
            <div className="space-y-3" role="tablist" aria-label="Frontend skill domains">
              {SKILL_DOMAINS.map((domain) => {
                const isSelected = domain.id === activeDomain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(domain.id)}
                    className={`w-full text-left rounded-[22px] p-5 border transition-all duration-200 flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#173E2B] text-[#FBFAF6] border-[#173E2B] shadow-[0_16px_36px_rgba(23,62,43,0.18)]'
                        : 'bg-[#FBFAF6] text-[#202820] border-[#173E2B]/12 hover:border-[#527B50]'
                    }`}
                  >
                    <div>
                      <span
                        className={`block font-tech text-[11px] uppercase tracking-[0.16em] ${
                          isSelected ? 'text-[#A5BC85]' : 'text-[#527B50]'
                        }`}
                      >
                        {domain.pillar}
                      </span>
                      <span className="mt-1 block font-editorial text-2xl font-medium">
                        {domain.title}
                      </span>
                    </div>

                    <span
                      className={`font-tech text-xs tabular-nums ${
                        isSelected ? 'text-[#DCE5CF]' : 'text-[#667064]'
                      }`}
                    >
                      {domain.coreSkills.length} Core Areas
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Deep Domain Detail & Skill Breakdown */}
          <motion.div
            key={activeDomain.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            className="lg:col-span-7 rounded-[32px] bg-[#FBFAF6] border border-[#173E2B]/12 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(23,62,43,0.06)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#173E2B]/12">
              <div>
                <p className="font-tech text-xs uppercase tracking-[0.16em] text-[#527B50]">
                  {activeDomain.pillar}
                </p>
                <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl text-[#173E2B]">
                  {activeDomain.title}
                </h3>
              </div>

              <span className="font-tech text-xs text-[#667064]">Interactive Syllabus</span>
            </div>

            <p className="mt-6 text-base leading-[1.75] text-[#202820]/88">
              {activeDomain.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeDomain.coreSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-[20px] bg-[#F2EFE5] p-5 border border-[#173E2B]/8"
                >
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#527B50] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-editorial text-lg font-medium text-[#173E2B]">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#667064]">
                        {skill.focus}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#173E2B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#527B50]">
                Benchmark of Mastery
              </span>
              <span className="text-sm font-medium text-[#173E2B]">
                {activeDomain.craftBenchmark}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
