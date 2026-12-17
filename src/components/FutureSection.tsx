import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu } from 'lucide-react';
import { FUTURE_TOPICS, GENERATED_ASSETS } from '../data/livingWebData';

export function FutureSection() {
  const [filter, setFilter] = useState<'all' | 'existing' | 'prediction'>('all');
  const [activeId, setActiveId] = useState<string>(FUTURE_TOPICS[0].id);

  const visibleTopics = FUTURE_TOPICS.filter(
    (item) => filter === 'all' || item.status === filter
  );

  const selectedTopic =
    visibleTopics.find((t) => t.id === activeId) ?? visibleTopics[0] ?? FUTURE_TOPICS[0];

  return (
    <section
      id="future"
      className="relative w-full overflow-hidden bg-[#173E2B] text-[#FBFAF6]"
    >
      {/* Full-width atmospheric horizon backdrop */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-end">
        <img
          src={GENERATED_ASSETS.futureHorizon}
          alt="Coastal mountain ridges veiled in pale sky blue mist with subtle glowing contour lines"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#173E2B] via-[#173E2B]/65 to-[#0F2B1D]/35"
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-28 pb-14">
          <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#B9D9E7]">
            Chapter VI · Horizon &amp; Frontier
          </p>
          <h2 className="mt-4 font-editorial text-[clamp(2.25rem,4.4vw,3.9rem)] leading-[1.06] font-medium text-[#FBFAF6] max-w-4xl">
            The next generation of the web will think, adapt and respond.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F2EFE5]/88 max-w-2xl">
            Distinguishing proven production capabilities from emerging architectural predictions
            keeps engineering grounded while preparing our systems for multimodal, edge-intelligent
            interfaces.
          </p>
        </div>
      </div>

      {/* Interactive Dual-Horizon Explorer (Existing Capabilities vs. Future Predictions) */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
        {/* Filter Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#FBFAF6]/15">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter future concepts">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-tech tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-[#FBFAF6] text-[#173E2B]'
                  : 'bg-[#0F2B1D]/80 text-[#DCE5CF] border border-[#FBFAF6]/15 hover:bg-[#0F2B1D]'
              }`}
            >
              All 10 Shifts
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('existing');
                const first = FUTURE_TOPICS.find((t) => t.status === 'existing');
                if (first) setActiveId(first.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-tech tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                filter === 'existing'
                  ? 'bg-[#A5BC85] text-[#0F2B1D]'
                  : 'bg-[#0F2B1D]/80 text-[#DCE5CF] border border-[#FBFAF6]/15 hover:bg-[#0F2B1D]'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Established Capabilities (Today)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('prediction');
                const first = FUTURE_TOPICS.find((t) => t.status === 'prediction');
                if (first) setActiveId(first.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-tech tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                filter === 'prediction'
                  ? 'bg-[#B9D9E7] text-[#0F2B1D]'
                  : 'bg-[#0F2B1D]/80 text-[#DCE5CF] border border-[#FBFAF6]/15 hover:bg-[#0F2B1D]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Emerging Horizon (Predictions)</span>
            </button>
          </div>

          <p className="font-tech text-xs text-[#DCE5CF]/75">
            5 Proven Today · 5 Next-Decade Trajectories
          </p>
        </div>

        {/* Asymmetric Split: Interactive Topic List + Highlighted Editorial Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visibleTopics.map((topic) => {
              const isSelected = topic.id === selectedTopic.id;
              const isExisting = topic.status === 'existing';
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveId(topic.id)}
                  className={`text-left rounded-[22px] p-5 border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#FBFAF6] text-[#173E2B] border-[#FBFAF6] shadow-[0_18px_40px_rgba(0,0,0,0.24)]'
                      : 'bg-[#0F2B1D]/65 text-[#F2EFE5] border-[#FBFAF6]/12 hover:border-[#A5BC85]/50 hover:bg-[#0F2B1D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-tech uppercase tracking-[0.14em]">
                    <span className={isSelected ? 'text-[#527B50]' : 'text-[#A5BC85]'}>
                      {topic.domain}
                    </span>
                    <span
                      className={
                        isSelected
                          ? 'text-[#173E2B]'
                          : isExisting
                          ? 'text-[#A5BC85]'
                          : 'text-[#B9D9E7]'
                      }
                    >
                      {isExisting ? 'Proven' : 'Forecast'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-medium leading-snug">
                    {topic.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Selected Feature Editorial Detail */}
          <motion.div
            key={selectedTopic.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="lg:col-span-5 rounded-[30px] bg-[#F2EFE5] text-[#202820] p-7 sm:p-10 lg:sticky lg:top-24"
          >
            <div className="flex items-center gap-2.5 text-xs font-tech uppercase tracking-[0.16em] text-[#527B50]">
              {selectedTopic.status === 'existing' ? (
                <Cpu className="w-4 h-4 text-[#173E2B]" aria-hidden="true" />
              ) : (
                <Compass className="w-4 h-4 text-[#527B50]" aria-hidden="true" />
              )}
              <span>{selectedTopic.statusLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedTopic.domain}</span>
            </div>

            <h3 className="mt-4 font-editorial text-3xl text-[#173E2B] leading-tight">
              {selectedTopic.title}
            </h3>

            <p className="mt-4 text-base leading-[1.75] text-[#202820]/90">
              {selectedTopic.summary}
            </p>

            <div className="mt-7 pt-5 border-t border-[#173E2B]/15">
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#527B50]">
                {selectedTopic.status === 'existing'
                  ? 'Current Production Reality'
                  : 'Trajectory & Architectural Signal'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#667064]">
                {selectedTopic.evidence}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
