import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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

type FantasyUniverse = (typeof FANTASY_UNIVERSES)[number];

export const OriginalIPSection: React.FC = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<OriginalCharacter | null>(null);
  const [selectedUniverse, setSelectedUniverse] = useState<FantasyUniverse | null>(null);
  const [universeFilter, setUniverseFilter] = useState<string>('All Characters');
  const [showUniverses, setShowUniverses] = useState<boolean>(true);
  const [showCharacters, setShowCharacters] = useState<boolean>(true);
  const [hiddenCardIds, setHiddenCardIds] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedCharacter && !selectedUniverse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCharacter(null);
        setSelectedUniverse(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCharacter, selectedUniverse]);

  const hideCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHiddenCardIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const restoreCards = (ids: string[]) => {
    setHiddenCardIds((prev) => prev.filter((id) => !ids.includes(id)));
  };

  const filterTabs = [
    'All Characters',
    'The Crystal Rose Saga',
    "Children's Stories",
    'Flora: Whispers in the Wind',
    'Starberry Skies',
  ];

  const visibleUniverses = FANTASY_UNIVERSES.filter((u) => !hiddenCardIds.includes(u.id));
  const hiddenUniverseIds = FANTASY_UNIVERSES.map((u) => u.id).filter((id) =>
    hiddenCardIds.includes(id)
  );

  const visibleCharacters = ORIGINAL_CHARACTERS.filter((char) => {
    if (hiddenCardIds.includes(char.id)) return false;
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

  const hiddenCharacterIds = ORIGINAL_CHARACTERS.map((c) => c.id).filter((id) =>
    hiddenCardIds.includes(id)
  );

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

          {/* Fantasy Universes — Small & Hideable Text Cards */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5F7367]">
                Original Fantasy Universes ({visibleUniverses.length})
              </p>
              <div className="flex items-center gap-2">
                {hiddenUniverseIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => restoreCards(hiddenUniverseIds)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 text-[#93512E] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Show Hidden ({hiddenUniverseIds.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowUniverses((prev) => !prev)}
                  aria-expanded={showUniverses}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 text-[#11241C] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                >
                  {showUniverses ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide Cards</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show Cards</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showUniverses && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {visibleUniverses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-1">
                      {visibleUniverses.map((universe) => (
                        <article
                          key={universe.id}
                          onClick={() => setSelectedUniverse(universe)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedUniverse(universe);
                            }
                          }}
                          className="group cursor-pointer rounded-xl floating-card floating-card-interactive p-4 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-1.5 text-[11px] text-[#5F7367] min-w-0">
                                <span className="font-mono text-[#93512E] shrink-0">{universe.index}</span>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{universe.subtitle}</span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => hideCard(universe.id, e)}
                                aria-label={`Hide ${universe.title}`}
                                title="Hide card"
                                className="w-7 h-7 rounded-full text-[#5F7367] hover:text-[#11241C] hover:bg-[#181B19]/5 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                              >
                                <EyeOff className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <h3 className="font-display text-xl font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors leading-snug">
                              {universe.title}
                            </h3>
                            <p className="mt-0.5 font-display italic text-sm text-[#93512E] line-clamp-1">
                              {universe.featuredStory}
                            </p>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-[#181B19]/10 flex items-center justify-between text-xs">
                            <span className="text-[#5F7367]">
                              {universe.creativeElements.length} canon elements
                            </span>
                            <span className="font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors">
                              View Details →
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="p-5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 text-center text-sm text-[#4E544F]">
                      All universe cards are hidden.{' '}
                      <button
                        type="button"
                        onClick={() => restoreCards(hiddenUniverseIds)}
                        className="font-medium text-[#93512E] underline underline-offset-4 cursor-pointer"
                      >
                        Restore all
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* C: Original Character Development — Small & Hideable Text Cards */}
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-1.5">
                  C. Original Character Development
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">
                  Established Character Profiles &amp; Consistency Sheets
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div role="tablist" aria-label="Filter characters by universe" className="flex flex-wrap gap-1.5">
                  {filterTabs.map((tab) => {
                    const active = universeFilter === tab;
                    return (
                      <button
                        key={tab}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setUniverseFilter(tab)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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

                {hiddenCharacterIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => restoreCards(hiddenCharacterIds)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 text-[#93512E] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Show Hidden ({hiddenCharacterIds.length})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowCharacters((prev) => !prev)}
                  aria-expanded={showCharacters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 text-[#11241C] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                >
                  {showCharacters ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide Cards</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show Cards</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showCharacters && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {visibleCharacters.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 py-1">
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
                          className="group cursor-pointer rounded-xl floating-card floating-card-interactive p-3.5 sm:p-4 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[11px] font-medium text-[#93512E] line-clamp-1">{char.universe}</p>
                              <button
                                type="button"
                                onClick={(e) => hideCard(char.id, e)}
                                aria-label={`Hide ${char.name}`}
                                title="Hide card"
                                className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full text-[#5F7367] hover:text-[#11241C] hover:bg-[#181B19]/5 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                              >
                                <EyeOff className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <h4 className="font-display text-xl font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors mt-0.5 leading-snug">
                              {char.name}
                            </h4>
                            <p className="text-sm text-[#5F7367] mt-0.5 line-clamp-1">{char.role}</p>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-[#181B19]/10 flex items-center justify-between">
                            <div className="flex items-center gap-1" aria-label="Character palette">
                              {char.palette.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-3 h-3 rounded-full border border-[#181B19]/15"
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
                  ) : (
                    <div className="p-5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10 text-center text-sm text-[#4E544F]">
                      No character cards shown in this filter.{' '}
                      {hiddenCharacterIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => restoreCards(hiddenCharacterIds)}
                          className="font-medium text-[#93512E] underline underline-offset-4 cursor-pointer"
                        >
                          Restore hidden cards
                        </button>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Fantasy Universe Message Box Modal with Small Thumbnail Image */}
      <AnimatePresence>
        {selectedUniverse && (
          <motion.div
            key="universe-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="universe-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-6 overflow-y-auto"
            onClick={() => setSelectedUniverse(null)}
          >
            <motion.div
              key={selectedUniverse.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto max-h-[88vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#181B19]/10 shrink-0">
                <p className="text-xs font-medium text-[#93512E]">
                  {selectedUniverse.index} · {selectedUniverse.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedUniverse(null)}
                  aria-label="Close universe details"
                  className="w-9 h-9 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-7 space-y-5 overflow-y-auto">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shrink-0">
                    {selectedUniverse.imageUrl ? (
                      <EditorialImage
                        src={selectedUniverse.imageUrl}
                        alt={selectedUniverse.title}
                        fallbackTitle={selectedUniverse.title}
                        plateVariant={selectedUniverse.plateVariant}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <CustomArtworkPlate variant={selectedUniverse.plateVariant} title={selectedUniverse.title} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 id="universe-modal-title" className="font-display text-2xl sm:text-3xl font-medium text-[#11241C]">
                      {selectedUniverse.title}
                    </h3>
                    <p className="mt-1 font-display italic text-base sm:text-lg text-[#93512E]">
                      {selectedUniverse.featuredStory}
                    </p>
                  </div>
                </div>

                <p className="text-base md:text-[17px] leading-[1.7] text-[#4E544F]">
                  {selectedUniverse.overview}
                </p>

                <div className="pt-4 border-t border-[#181B19]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2.5">
                    Canon &amp; Creative Elements
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-base text-[#181B19]">
                    {selectedUniverse.creativeElements.map((el) => (
                      <li key={el}>· {el}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character Profile Message Box Modal with Small Thumbnail Image */}
      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            key="character-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="character-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-6 overflow-y-auto"
            onClick={() => setSelectedCharacter(null)}
          >
            <motion.div
              key={selectedCharacter.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto max-h-[88vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#181B19]/10 shrink-0">
                <p className="text-xs font-medium text-[#5F7367]">
                  Character Reference Sheet · {selectedCharacter.universe}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCharacter(null)}
                  aria-label="Close character profile"
                  className="w-9 h-9 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-7 space-y-5 overflow-y-auto">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shrink-0">
                    {selectedCharacter.imageUrl ? (
                      <EditorialImage
                        src={selectedCharacter.imageUrl}
                        alt={selectedCharacter.name}
                        fallbackTitle={selectedCharacter.name}
                        plateVariant={selectedCharacter.plateVariant}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <CustomArtworkPlate variant={selectedCharacter.plateVariant} title={selectedCharacter.name} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#93512E]">{selectedCharacter.universe}</p>
                    <h3 id="character-modal-title" className="font-display text-2xl sm:text-3xl font-medium text-[#11241C]">
                      {selectedCharacter.name}
                    </h3>
                    <p className="text-base text-[#5F7367] mt-0.5">{selectedCharacter.role}</p>
                  </div>
                </div>

                <div className="space-y-4 text-base md:text-[17px] leading-relaxed text-[#4E544F] pt-4 border-t border-[#181B19]/10">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
