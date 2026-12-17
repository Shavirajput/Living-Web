import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { GENERATED_ASSETS } from '../data/livingWebData';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0F2B1D] text-[#FBFAF6] flex flex-col justify-end"
    >
      {/* Full-bleed parallax nature + subtle living network landscape */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 -top-8 -bottom-12 pointer-events-none"
      >
        <img
          src={GENERATED_ASSETS.heroLandscape}
          alt="Emerald mountain valley with a winding river carrying warm filaments of light"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Measured scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2B1D]/92 via-[#173E2B]/48 to-[#0F2B1D]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2B1D]/70 via-transparent to-[#0F2B1D]/30"
        />
      </motion.div>

      {/* Main Hero Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-28 pb-24 sm:pb-28 lg:pb-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary Editorial Statement */}
          <div className="lg:col-span-8">
            <p className="font-tech text-xs sm:text-sm tracking-[0.22em] uppercase text-[#DCE5CF] mb-5">
              The Future of Frontend Engineering
            </p>

            <h1 className="font-editorial text-[clamp(2.45rem,5.4vw,4.75rem)] leading-[1.04] tracking-tight font-medium text-[#FBFAF6] max-w-4xl">
              The web is evolving.
              <br />
              <span className="italic font-normal text-[#DCE5CF]">
                Are we building it ready?
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#F2EFE5]/88 max-w-xl font-normal">
              Behind every seamless digital experience lies an invisible architecture. Discover how
              frontend engineering shapes performance today and creates the possibilities of
              tomorrow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#evolution"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FBFAF6] text-[#173E2B] text-sm font-medium tracking-wide hover:bg-[#DCE5CF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore the Evolution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#performance"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FBFAF6]/35 bg-[#173E2B]/45 backdrop-blur-md text-[#FBFAF6] text-sm font-medium tracking-wide hover:bg-[#FBFAF6]/15 transition-colors whitespace-nowrap shrink-0"
              >
                Discover Performance
              </a>
            </div>
          </div>

          {/* Floating Glassmorphic Performance Annotations (No pulsing dots, crisp tabular data) */}
          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <div className="w-full max-w-sm rounded-[24px] bg-[#173E2B]/55 backdrop-blur-md border border-[#FBFAF6]/15 p-5 text-[#FBFAF6]">
              <p className="font-tech text-[11px] tracking-[0.18em] uppercase text-[#A5BC85] mb-3">
                Human Perception Thresholds
              </p>
              <dl className="grid grid-cols-3 gap-4 divide-x divide-[#FBFAF6]/15">
                <div className="pr-2">
                  <dt className="text-[11px] text-[#DCE5CF]/80">Frame Budget</dt>
                  <dd className="font-tech text-lg font-medium tabular-nums mt-0.5">16.6 ms</dd>
                </div>
                <div className="pl-3 pr-2">
                  <dt className="text-[11px] text-[#DCE5CF]/80">Target LCP</dt>
                  <dd className="font-tech text-lg font-medium tabular-nums mt-0.5">≤ 2.5 s</dd>
                </div>
                <div className="pl-3">
                  <dt className="text-[11px] text-[#DCE5CF]/80">Target INP</dt>
                  <dd className="font-tech text-lg font-medium tabular-nums mt-0.5">≤ 200 ms</dd>
                </div>
              </dl>
            </div>

            <a
              href="#architecture"
              className="hidden lg:inline-flex items-center gap-2.5 text-xs font-tech tracking-[0.16em] uppercase text-[#DCE5CF]/85 hover:text-white transition-colors pt-2"
            >
              <span>Scroll to begin reading</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Organic Curved Bottom Boundary Transitioning to Warm Cream */}
      <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 lg:h-20 block"
          aria-hidden="true"
        >
          <path
            d="M0,48 C320,96 640,0 1040,42 C1240,62 1360,38 1440,22 L1440,84 L0,84 Z"
            fill="#F2EFE5"
          />
        </svg>
      </div>
    </section>
  );
}
