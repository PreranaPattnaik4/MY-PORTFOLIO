import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  FANTASY_UNIVERSES,
  ORIGINAL_CHARACTERS,
  OriginalCharacter,
  PETALS_STUDIO_DATA,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage, PetalsStudioLogo } from './ArtworkPlates';

export const StudioAndOriginalIP: React.FC = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<OriginalCharacter | null>(null);
  const [universeFilter, setUniverseFilter] = useState<string>('All Characters');

  useEffect(() => {
    if (!selectedCharacter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCharacter(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCharacter]);

  const filterTabs = ['All Characters', 'MoonMist Series', "Children's Storybook", 'The Crystal Rose Saga', 'Indian Heritage'];

  const visibleCharacters = ORIGINAL_CHARACTERS.filter((char) => {
    if (universeFilter === 'All Characters') return true;
    if (universeFilter === "Children's Storybook") {
      return char.universe.includes("Children's") || char.universe.includes('Coco');
    }
    if (universeFilter === 'Indian Heritage') {
      return char.universe.includes('Heritage');
    }
    return char.universe.includes(universeFilter);
  });

  return (
    <>
      {/* SECTION 4: PETALS CREATIVE STUDIO */}
      <section id="creative-projects" className="py-12 lg:py-14 bg-[#0B120F] text-[#EAE6DF] border-b border-[#FAF8F4]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Official Studio Brand Lockup & Positioning */}
            <div className="lg:col-span-5">
              <div className="p-6 md:p-7 rounded-2xl floating-card text-[#EAE6DF] flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="shrink-0">
                  <PetalsStudioLogo darkSurface size="md" />
                </div>
                <div className="flex-1 sm:border-l sm:border-[#FAF8F4]/10 sm:pl-5">
                  <p className="font-display italic text-xl text-[#FAF8F4] leading-snug">
                    &ldquo;{PETALS_STUDIO_DATA.tagline}&rdquo;
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-[#FAF8F4]/10 flex flex-col gap-1.5 text-xs text-[#95A69B]">
                    <span>Founder &amp; Creative Director: Prerana Kailash Pattnaik</span>
                    <a
                      href={PETALS_STUDIO_DATA.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-1.5 font-medium text-[#D99B72] hover:text-[#FAF8F4] underline underline-offset-4 transition-colors"
                    >
                      <span>petalscreativestudio.com</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Studio Vision & Master Painting Style */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                  Featured Creative Studio · {PETALS_STUDIO_DATA.role}
                </p>
                <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                  PETALS Creative Studio
                </h2>
                <p className="mt-3 text-base leading-[1.68] text-[#C2C9C3]">
                  A fantasy storytelling, illustration, and animation studio created as my flagship creative venture—distinct
                  from my personal sketchbook identity—dedicated to building enduring illustrated worlds, character lore,
                  storybooks, and AI-assisted cinematic visual development.
                </p>
              </div>

              <div className="p-4 md:p-5 rounded-2xl floating-card">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#D99B72] mb-1.5">
                  PETALS Master Painting Style
                </p>
                <p className="text-sm leading-relaxed text-[#EAE6DF]">
                  {PETALS_STUDIO_DATA.masterPaintingStyle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-xs md:text-sm text-[#C2C9C3]">
                {PETALS_STUDIO_DATA.pillars.map((pillar) => (
                  <p key={pillar} className="py-1.5 border-b border-[#FAF8F4]/10">
                    · {pillar}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WORLDS OF IMAGINATION — ORIGINAL CREATIVE IP */}
      <section id="original-ip" className="py-12 lg:py-14 bg-[#0B120F]">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#FAF8F4]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                Original Creative IP
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                WORLDS OF IMAGINATION — Original Creative IP
              </h2>
            </div>
            <p className="text-sm text-[#C2C9C3] max-w-lg leading-relaxed">
              Original interconnected fantasy universes and established character canons crafted in the PETALS
              watercolor-and-gouache painting style.
            </p>
          </div>

          {/* A & B: Fantasy Universes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {FANTASY_UNIVERSES.map((universe) => (
              <article
                key={universe.id}
                className="rounded-2xl overflow-hidden floating-card flex flex-col"
              >
                <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#11241C]">
                  <EditorialImage
                    src={universe.imageUrl}
                    alt={`${universe.title} — ${universe.featuredStory}`}
                    fallbackTitle={universe.title}
                    plateVariant={universe.plateVariant}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#95A69B] mb-2">
                      <span className="font-mono text-[#D99B72]">{universe.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{universe.subtitle}</span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4]">{universe.title}</h3>
                    <p className="mt-1 font-display italic text-base text-[#D99B72]">{universe.featuredStory}</p>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#C2C9C3]">{universe.overview}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#FAF8F4]/10">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#95A69B] mb-2">
                      Canon &amp; Creative Elements
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#EAE6DF]">
                      {universe.creativeElements.map((el) => (
                        <li key={el} className="leading-relaxed">
                          · {el}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* C: Original Character Development */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-1.5">
                  C. Original Character Development
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4]">
                  Established Character Profiles &amp; Consistency Sheets
                </h3>
              </div>

              <div role="tablist" aria-label="Filter characters by universe" className="flex flex-wrap gap-2">
                {filterTabs.map((tab) => {
                  const active = universeFilter === tab;
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setUniverseFilter(tab)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#B46B43] text-[#FAF8F4]'
                          : 'bg-[#121C17] border border-[#FAF8F4]/10 text-[#C2C9C3] hover:bg-[#1B2A22] hover:text-[#FAF8F4]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleCharacters.map((char) => (
                <article
                  key={char.id}
                  onClick={() => setSelectedCharacter(char)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCharacter(char);
                    }
                  }}
                  className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C3A3]"
                >
                  <div>
                    <div className="h-44 w-full overflow-hidden bg-[#17211D]">
                      {char.imageUrl ? (
                        <EditorialImage
                          src={char.imageUrl}
                          alt={`${char.name} — ${char.universe}`}
                          fallbackTitle={char.name}
                          plateVariant={char.plateVariant}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <CustomArtworkPlate
                          variant={char.plateVariant}
                          title={char.name}
                          className="transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>

                    <div className="p-4">
                      <p className="text-[11px] font-medium text-[#D99B72]">{char.universe}</p>
                      <h4 className="font-display text-xl font-medium text-[#FAF8F4] mt-0.5">{char.name}</h4>
                      <p className="text-xs text-[#95A69B] mt-0.5">{char.role}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[#C2C9C3]">{char.visualIdentity}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-3.5 pt-2.5 border-t border-[#FAF8F4]/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-label="Character palette">
                      {char.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-[#FAF8F4]/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#FAF8F4] group-hover:text-[#D9C3A3] transition-colors">
                      View Sheet →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Character Profile & Reference Sheet Modal */}
      {selectedCharacter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="character-modal-title"
          className="fixed inset-0 z-50 bg-[#050A08]/88 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setSelectedCharacter(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#121C17] text-[#EAE6DF] rounded-2xl border border-[#D9C3A3]/20 overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B120F] border-b border-[#FAF8F4]/10">
              <p className="text-xs font-medium text-[#95A69B]">
                Character Reference Sheet · {selectedCharacter.universe}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCharacter(null)}
                aria-label="Close character profile"
                className="w-10 h-10 rounded-lg bg-[#16221C] hover:bg-[#B46B43] text-[#FAF8F4] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[#17211D] min-h-[300px]">
                {selectedCharacter.imageUrl ? (
                  <EditorialImage
                    src={selectedCharacter.imageUrl}
                    alt={selectedCharacter.name}
                    fallbackTitle={selectedCharacter.name}
                    plateVariant={selectedCharacter.plateVariant}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CustomArtworkPlate variant={selectedCharacter.plateVariant} title={selectedCharacter.name} />
                )}
              </div>

              <div className="md:col-span-7 p-6 md:p-8 space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#D99B72]">{selectedCharacter.universe}</p>
                  <h3 id="character-modal-title" className="font-display text-3xl md:text-4xl font-medium text-[#FAF8F4]">
                    {selectedCharacter.name}
                  </h3>
                  <p className="text-sm text-[#95A69B] mt-1">{selectedCharacter.role}</p>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-[#C2C9C3] pt-3 border-t border-[#FAF8F4]/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F4]">
                      Personality &amp; Visual Identity
                    </p>
                    <p className="mt-1">
                      {selectedCharacter.personality} {selectedCharacter.visualIdentity}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F4]">
                      Costume &amp; Accessory Development
                    </p>
                    <p className="mt-1">{selectedCharacter.costumeAndAccessories}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F4]">
                      Facial Expressions &amp; Pose Explorations
                    </p>
                    <p className="mt-1">{selectedCharacter.expressionsAndPoses}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B120F] border border-[#FAF8F4]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B72]">
                      Character Consistency Reference
                    </p>
                    <p className="mt-1 text-xs text-[#EAE6DF]">{selectedCharacter.consistencyNotes}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
