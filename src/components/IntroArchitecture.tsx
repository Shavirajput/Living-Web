import { motion } from 'framer-motion';
import { GENERATED_ASSETS } from '../data/livingWebData';
import { EditorialImage } from './EditorialImage';

const PILLARS = [
  {
    index: '01',
    title: 'Experience',
    description:
      'Typography, spatial pacing, tactile motion, and accessibility work together so an interface feels calm, legible, and immediately intelligible.',
  },
  {
    index: '02',
    title: 'Performance',
    description:
      'Every network byte, main-thread millisecond, and GPU composite frame governs whether a visitor stays immersed or abandons the page.',
  },
  {
    index: '03',
    title: 'Evolution',
    description:
      'Frontend engineering is shifting from assembling static screens to orchestrating adaptive, edge-delivered, and intelligent browser runtimes.',
  },
];

export function IntroArchitecture() {
  return (
    <section
      id="architecture"
      className="relative bg-[#F2EFE5] text-[#202820] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Asymmetric Layered Botanical Architecture Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Subtle sage-moss organic backdrop offset */}
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-4 sm:-left-6 w-3/4 h-3/4 rounded-[40px] bg-[#DCE5CF] -z-0"
            />
            <div className="relative z-10">
              <EditorialImage
                src={GENERATED_ASSETS.architectureNetwork}
                alt="Translucent fern leaves layered beneath architectural glass plates with fine light refraction"
                className="rounded-t-[140px] rounded-b-[28px] shadow-[0_24px_60px_rgba(23,62,43,0.12)] aspect-[3/4]"
                imgClassName="hover:scale-[1.03]"
                caption="Fig. 01 — Structural layers: semantic markup, cascading style rules, and optical synthesis."
              />
            </div>

            {/* Overlapping minimal archival quote card */}
            <div className="relative z-20 -mt-12 ml-auto mr-3 sm:mr-6 max-w-[270px] rounded-[20px] bg-[#FBFAF6] border border-[#173E2B]/12 p-5 shadow-[0_14px_34px_rgba(23,62,43,0.08)]">
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#527B50]">
                The Invisible Layer
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#202820]">
                A 100 ms delay breaks the illusion of direct manipulation; clarity begins in how
                bytes enter the browser.
              </p>
            </div>
          </motion.div>

          {/* Right Side: Editorial Essay & Unboxed Numbered Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-tech text-xs uppercase tracking-[0.2em] text-[#527B50]">
              Chapter I · The Invisible Architecture
            </p>

            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-medium text-[#173E2B] max-w-2xl">
              What you see is only the beginning.
            </h2>

            <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#202820]/90 max-w-2xl">
              <p className="first-letter:text-5xl first-letter:font-editorial first-letter:font-medium first-letter:text-[#173E2B] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.88]">
                Visitors encounter a finished surface: crisp photography, responsive grids, and
                quiet typography. Yet beneath every pixel operates an intricate choreography linking
                design intention, JavaScript execution, browser rendering engines, and edge
                networks.
              </p>
              <p className="text-[#667064]">
                Frontend engineering is the discipline where art direction meets systems physics.
                How a stylesheet cascades, when a font swaps, how images decode, and whether an
                interaction yields the main thread determine not only speed, but human trust.
              </p>
            </div>

            {/* Three Editorial Indicators separated by clean hairlines (not 3-column card clones) */}
            <div className="mt-12 border-t border-[#173E2B]/15 divide-y divide-[#173E2B]/15">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-tech text-xs tracking-[0.16em] text-[#527B50] tabular-nums">
                      {pillar.index}
                    </span>
                    <span aria-hidden="true" className="text-[#D9CBB2]">
                      —
                    </span>
                    <h3 className="font-editorial text-xl font-medium text-[#173E2B]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#667064]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
