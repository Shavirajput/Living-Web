/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroArchitecture } from './components/IntroArchitecture';
import { PerformancePipeline } from './components/PerformancePipeline';
import { PerformanceLab } from './components/PerformanceLab';
import { EcosystemMap } from './components/EcosystemMap';
import { EvolutionTimeline } from './components/EvolutionTimeline';
import { FutureSection } from './components/FutureSection';
import { DeveloperTomorrow } from './components/DeveloperTomorrow';
import { SkillsEcosystem } from './components/SkillsEcosystem';
import { ClosingAndFooter } from './components/ClosingAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2EFE5] text-[#202820] selection:bg-[#173E2B] selection:text-[#FBFAF6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#173E2B] focus:text-[#FBFAF6] focus:text-xs focus:font-tech"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <IntroArchitecture />
          <PerformancePipeline />
          <PerformanceLab />
          <EcosystemMap />
          <EvolutionTimeline />
          <FutureSection />
          <DeveloperTomorrow />
          <SkillsEcosystem />
        </main>

        <ClosingAndFooter />
      </div>
    </MotionConfig>
  );
}
