import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndJourney } from './components/HeroAndJourney';
import { StartupStudioSection, OriginalIPSection } from './components/StudioAndOriginalIP';
import { StorybooksSection } from './components/StorybooksAndHeritage';
import { VideoAnimationSection, VisualWorldsSection } from './components/VisualWorldsAndCinema';
import {
  BrandingSection,
  EducationArtisticContactSections,
  ProcessAndToolsSections,
} from './components/BrandingProcessToolsContact';

export default function App() {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#181B19] flex flex-col">
      <Navbar onContactClick={() => scrollTo('#contact')} />

      <main className="flex-1">
        {/* 1. Hero · 2. About · 3. Creative Expertise · 4. Skills Summary */}
        <HeroAndJourney
          onExploreWork={() => scrollTo('#my-projects')}
          onContact={() => scrollTo('#contact')}
        />

        {/* 5. My Creative Process · 6. AI Creative Tools & Production Workflow */}
        <ProcessAndToolsSections />

        {/* 7. AI Video, Animation & Cinematic Production */}
        <VideoAnimationSection />

        {/* 8. My Projects (Visual Worlds · Visual Identity) */}
        <VisualWorldsSection />
        <BrandingSection />

        {/* 9. My Startup (PETALS Creative Studio) */}
        <StartupStudioSection />

        {/* 10. Original Creative IP & Children's Books */}
        <OriginalIPSection />
        <StorybooksSection />

        {/* Education & Certifications · 11. Artistic Journey · 12. Dark Contact & Footer */}
        <EducationArtisticContactSections />
      </main>
    </div>
  );
}
