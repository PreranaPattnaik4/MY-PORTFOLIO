import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  FANTASY_UNIVERSES,
  ORIGINAL_CHARACTERS,
  OriginalCharacter,
  PETALS_STUDIO_DATA,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

export const StartupStudioSection: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const inner = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Left Official Studio Brand Lockup & Positioning — Square Card */}
      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-[400px] sm:aspect-square p-6 md:p-7 rounded-2xl floating-card text-[#181B19] flex flex-col items-center justify-between text-center gap-3.5">
          <div className="shrink-0 flex items-center justify-center">
            <img
              src="/src/assets/images/petals_creative_studio_logo.png"
              alt="PETALS Creative Studio official watercolor logo"
              className="w-36 sm:w-44 h-auto object-contain mix-blend-multiply"
            />
          </div>

          <p className="font-display italic text-lg sm:text-xl text-[#11241C] leading-snug max-w-[26ch]">
            &ldquo;{PETALS_STUDIO_DATA.tagline}&rdquo;
          </p>

          <div className="w-full pt-4 border-t border-[#181B19]/10 flex flex-col items-center gap-1.5 text-xs text-[#5F7367]">
            <span>Founder &amp; Creative Director: Prerana Kailash Pattnaik</span>
            <a
              href={PETALS_STUDIO_DATA.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 font-medium text-[#93512E] hover:text-[#11241C] underline underline-offset-4 transition-colors"
            >
              <span>petalscreativestudio.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Studio Vision & Master Painting Style */}
      <div className="lg:col-span-7 space-y-4">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-1">
            MY STARTUP
          </p>
          <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#5F7367] mb-2">
            Featured Creative Studio · {PETALS_STUDIO_DATA.role}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
            PETALS Creative Studio
          </h2>
          <p className="mt-3 text-[17px] leading-[1.68] text-[#4E544F]">
            A fantasy storytelling, illustration, and animation studio created as my flagship creative venture—distinct
            from my personal sketchbook identity—dedicated to building enduring illustrated worlds, character lore,
            storybooks, and AI-assisted cinematic visual development.
          </p>
        </div>

        <div className="p-4 md:p-5 rounded-2xl floating-card">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-1.5">
            PETALS Master Painting Style
          </p>
          <p className="text-base md:text-[17px] leading-relaxed text-[#181B19]">
            {PETALS_STUDIO_DATA.masterPaintingStyle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2 text-base text-[#4E544F]">
          {PETALS_STUDIO_DATA.pillars.map((pillar) => (
            <p key={pillar} className="py-1.5 border-b border-[#181B19]/10">
              · {pillar}
            </p>
          ))}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div
        id="creative-projects"
        className="scroll-mt-20 p-6 md:p-8 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10"
      >
        {inner}
      </div>
    );
  }

  return (
    <section id="creative-projects" className="py-12 lg:py-14 bg-white text-[#181B19] border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">{inner}</div>
    </section>
  );
};

export const OriginalIPSection: React.FC = () => {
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

  const filterTabs = [
    'All Characters',
    'The Crystal Rose Saga',
    "Children's Stories",
    'Flora: Whispers in the Wind',
    'Starberry Skies',
  ];

  const visibleCharacters = ORIGINAL_CHARACTERS.filter((char) => {
    if (universeFilter === 'All Characters') return true;
    if (universeFilter === 'The Crystal Rose Saga') {
      return char.universe.includes('Crystal Rose');
    }
    if (universeFilter === "Children's Stories") {
      return (
        char.universe.includes('Forest That Forgot to Smile') ||
        char.universe.includes('Little Pencil') ||
        char.universe.includes('Little Mermaid') ||
        char.universe.includes('Starberry Skies')
      );
    }
    return char.universe.includes(universeFilter);
  });

  return (
    <>
      {/* WORLDS OF IMAGINATION — ORIGINAL CREATIVE IP */}
      <section id="original-ip" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
                Original Creative IP
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
                WORLDS OF IMAGINATION — Original Creative IP
              </h2>
            </div>
            <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
              Original interconnected fantasy universes and established character canons crafted in the PETALS
              watercolor-and-gouache painting style.
            </p>
          </div>

          {/* Fantasy Universes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {FANTASY_UNIVERSES.map((universe) => (
              <article
                key={universe.id}
                className="rounded-2xl overflow-hidden floating-card flex flex-col"
              >
                <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#F7F7F5]">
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
                    <div className="flex items-center gap-2 text-xs text-[#5F7367] mb-2">
                      <span className="font-mono text-[#93512E]">{universe.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{universe.subtitle}</span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">{universe.title}</h3>
                    <p className="mt-1 font-display italic text-[17px] text-[#93512E]">{universe.featuredStory}</p>
                    <p className="mt-2.5 text-base md:text-[17px] leading-[1.68] text-[#4E544F]">{universe.overview}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#181B19]/10">
                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#5F7367] mb-2">
                      Canon &amp; Creative Elements
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-base text-[#181B19]">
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
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-1.5">
                  C. Original Character Development
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">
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
                          ? 'bg-[#11241C] text-[#FAF8F4]'
                          : 'bg-[#F7F7F5] border border-[#181B19]/10 text-[#4E544F] hover:bg-[#E3EAE3] hover:text-[#11241C]'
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
                  className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
                >
                  <div>
                    <div className="h-44 w-full overflow-hidden bg-[#F7F7F5]">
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
                      <p className="text-xs font-medium text-[#93512E]">{char.universe}</p>
                      <h4 className="font-display text-xl font-medium text-[#11241C] mt-0.5">{char.name}</h4>
                      <p className="text-base text-[#5F7367] mt-0.5">{char.role}</p>
                      <p className="mt-2 text-base leading-relaxed text-[#4E544F]">{char.visualIdentity}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-3.5 pt-2.5 border-t border-[#181B19]/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-label="Character palette">
                      {char.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-[#181B19]/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors">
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
          className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setSelectedCharacter(null)}
        >
          <div
            className="w-full max-w-4xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#F7F7F5] border-b border-[#181B19]/10">
              <p className="text-xs font-medium text-[#5F7367]">
                Character Reference Sheet · {selectedCharacter.universe}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCharacter(null)}
                aria-label="Close character profile"
                className="w-10 h-10 rounded-lg bg-white border border-[#181B19]/10 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[#F7F7F5] min-h-[300px]">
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
                  <p className="text-xs font-medium text-[#93512E]">{selectedCharacter.universe}</p>
                  <h3 id="character-modal-title" className="font-display text-3xl md:text-4xl font-medium text-[#11241C]">
                    {selectedCharacter.name}
                  </h3>
                  <p className="text-base md:text-[17px] text-[#5F7367] mt-1">{selectedCharacter.role}</p>
                </div>

                <div className="space-y-4 text-base md:text-[17px] leading-relaxed text-[#4E544F] pt-3 border-t border-[#181B19]/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                      Personality &amp; Visual Identity
                    </p>
                    <p className="mt-1">
                      {selectedCharacter.personality} {selectedCharacter.visualIdentity}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                      Costume &amp; Accessory Development
                    </p>
                    <p className="mt-1">{selectedCharacter.costumeAndAccessories}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                      Facial Expressions &amp; Pose Explorations
                    </p>
                    <p className="mt-1">{selectedCharacter.expressionsAndPoses}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E]">
                      Character Consistency Reference
                    </p>
                    <p className="mt-1 text-base text-[#181B19]">{selectedCharacter.consistencyNotes}</p>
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
