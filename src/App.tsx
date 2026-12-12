import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndJourney } from './components/HeroAndJourney';
import { StudioAndOriginalIP } from './components/StudioAndOriginalIP';
import { StorybooksAndHeritage } from './components/StorybooksAndHeritage';
import { VisualWorldsAndCinema } from './components/VisualWorldsAndCinema';
import { BrandingProcessToolsContact } from './components/BrandingProcessToolsContact';

export default function App() {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B120F] text-[#EAE6DF] flex flex-col">
      <Navbar onContactClick={() => scrollTo('#contact')} />

      <main className="flex-1">
        <HeroAndJourney
          onExploreWork={() => scrollTo('#original-ip')}
          onContact={() => scrollTo('#contact')}
        />
        <StudioAndOriginalIP />
        <StorybooksAndHeritage />
        <VisualWorldsAndCinema />
        <BrandingProcessToolsContact />
      </main>
    </div>
  );
}
