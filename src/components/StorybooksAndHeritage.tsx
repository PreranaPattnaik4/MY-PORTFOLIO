import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CHILDRENS_STORYBOOKS,
  FANTASY_UNIVERSES,
  ORIGINAL_CHARACTERS,
  OriginalCharacter,
  StorybookItem,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

type FantasyUniverse = (typeof FANTASY_UNIVERSES)[number];

export const StorybooksSection: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [activeBook, setActiveBook] = useState<StorybookItem | null>(null);
  const [selectedUniverseCard, setSelectedUniverseCard] = useState<FantasyUniverse | null>(null);
  const [selectedCharacterCard, setSelectedCharacterCard] = useState<OriginalCharacter | null>(null);
  const [showIpCards, setShowIpCards] = useState<boolean>(true);
  const [hiddenIpIds, setHiddenIpIds] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setSelectedUniverseCard(null);
    setSelectedCharacterCard(null);
    setShowIpCards(true);
  }, [activeBook?.id]);

  useEffect(() => {
    if (!activeBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedUniverseCard || selectedCharacterCard) {
          setSelectedUniverseCard(null);
          setSelectedCharacterCard(null);
        } else {
          setActiveBook(null);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeBook, selectedUniverseCard, selectedCharacterCard]);

  const hideIpCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHiddenIpIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    if (selectedUniverseCard?.id === id) setSelectedUniverseCard(null);
    if (selectedCharacterCard?.id === id) setSelectedCharacterCard(null);
  };

  const restoreIpCards = (ids: string[]) => {
    setHiddenIpIds((prev) => prev.filter((id) => !ids.includes(id)));
  };

  const bookUniverses = activeBook
    ? FANTASY_UNIVERSES.filter((u) => activeBook.universeIds?.includes(u.id))
    : [];
  const bookCharacters = activeBook
    ? ORIGINAL_CHARACTERS.filter((c) => activeBook.characterIds?.includes(c.id))
    : [];

  const allStoryIpIds = [...bookUniverses.map((u) => u.id), ...bookCharacters.map((c) => c.id)];
  const hiddenStoryIpIds = allStoryIpIds.filter((id) => hiddenIpIds.includes(id));
  const visibleBookUniverses = bookUniverses.filter((u) => !hiddenIpIds.includes(u.id));
  const visibleBookCharacters = bookCharacters.filter((c) => !hiddenIpIds.includes(c.id));

  const innerContent = (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#181B19]/10">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
            Children&apos;s Books &amp; Illustrated Publishing
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
            STORIES THAT BLOOM — Children&apos;s Books &amp; Illustrated Publishing
          </h2>
        </div>
        <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
          Picture-book storytelling, fantasy story worlds, character consistency sheets, and illustrated page concepts
          designed for young readers and dreamers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHILDRENS_STORYBOOKS.map((book, idx) => {
          const isLead = idx === 0;
          const ipCount = (book.universeIds?.length ?? 0) + (book.characterIds?.length ?? 0);

          return (
            <article
              key={book.id}
              onClick={() => setActiveBook(book)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveBook(book);
                }
              }}
              className={`group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E] ${
                isLead ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col justify-between'
              }`}
            >
              <div className={isLead ? 'lg:col-span-5 h-56 sm:h-64 lg:h-full min-h-[220px] bg-[#F7F7F5] overflow-hidden' : ''}>
                {isLead ? (
                  book.imageUrl ? (
                    <EditorialImage
                      src={book.imageUrl}
                      alt={book.title}
                      fallbackTitle={book.title}
                      plateVariant={book.plateVariant}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <CustomArtworkPlate
                      variant={book.plateVariant}
                      title={book.title}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )
                ) : (
                  <>
                    <div className="h-44 sm:h-48 w-full overflow-hidden bg-[#F7F7F5]">
                      {book.imageUrl ? (
                        <EditorialImage
                          src={book.imageUrl}
                          alt={book.title}
                          fallbackTitle={book.title}
                          plateVariant={book.plateVariant}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <CustomArtworkPlate
                          variant={book.plateVariant}
                          title={book.title}
                          className="transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>

                    <div className="p-4 md:p-5">
                      <div className="flex items-center gap-2 text-xs text-[#5F7367] mb-1.5">
                        <span className="font-mono text-[#93512E] tabular-nums">{book.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.seriesOrFocus}</span>
                      </div>

                      <h3 className="font-display text-2xl font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors">
                        {book.title}
                      </h3>
                      <p className="mt-1.5 text-base md:text-[17px] leading-relaxed text-[#4E544F]">{book.summary}</p>
                    </div>
                  </>
                )}
              </div>

              {isLead ? (
                <div className="lg:col-span-7 p-5 md:p-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5F7367] mb-2">
                      <span className="font-mono text-[#93512E] tabular-nums">{book.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{book.seriesOrFocus}</span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors">
                      {book.title}
                    </h3>
                    <p className="mt-2 text-base md:text-[17px] leading-relaxed text-[#4E544F]">{book.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-[#181B19]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm text-[#5F7367]">
                      {book.statusNote}
                      {ipCount > 0 ? ` · ${ipCount} IP ${ipCount === 1 ? 'card' : 'cards'} inside` : ''}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-base font-medium text-[#11241C] group-hover:text-[#93512E] whitespace-nowrap shrink-0">
                      <BookOpen className="w-4 h-4" />
                      <span>Inspect Story</span>
                    </span>
                  </div>
                </div>
              ) : (
                <div className="px-4 md:px-5 pb-4 pt-3 border-t border-[#181B19]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-[#5F7367]">
                    {book.statusNote}
                    {ipCount > 0 ? ` · ${ipCount} IP ${ipCount === 1 ? 'card' : 'cards'} inside` : ''}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-base font-medium text-[#11241C] group-hover:text-[#93512E] whitespace-nowrap shrink-0">
                    <BookOpen className="w-4 h-4" />
                    <span>Inspect Story</span>
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );

  return (
    <>
      {/* CHILDREN'S BOOKS & ILLUSTRATED PUBLISHING */}
      {embedded ? (
        <div
          id="storybooks"
          className="scroll-mt-20 p-6 md:p-8 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10"
        >
          {innerContent}
        </div>
      ) : (
        <section id="storybooks" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
          <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">{innerContent}</div>
        </section>
      )}

      {/* Dedicated Story Message Box Modal with Moved Original Creative IP Cards */}
      <AnimatePresence>
        {activeBook && (
          <motion.div
            key="storybook-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
            onClick={() => setActiveBook(null)}
          >
            <motion.div
              key={activeBook.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-5xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-[#181B19]/10 shrink-0">
                <p className="text-xs font-medium text-[#5F7367] truncate">
                  {activeBook.seriesOrFocus} · {activeBook.statusNote}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveBook(null)}
                  aria-label="Close story details"
                  className="w-9 h-9 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Story Message Box Body */}
              <div className="flex-1 overflow-y-auto bg-white">
                <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#181B19]/10">
                  <div className="md:col-span-5 bg-[#F7F7F5] min-h-[240px] md:min-h-[300px]">
                    {activeBook.imageUrl ? (
                      <EditorialImage
                        src={activeBook.imageUrl}
                        alt={activeBook.title}
                        fallbackTitle={activeBook.title}
                        plateVariant={activeBook.plateVariant}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <CustomArtworkPlate variant={activeBook.plateVariant} title={activeBook.title} className="h-full" />
                    )}
                  </div>

                  <div className="md:col-span-7 p-6 md:p-7 space-y-4">
                    <div>
                      <h3 id="book-modal-title" className="font-display text-3xl font-medium text-[#11241C]">
                        {activeBook.title}
                      </h3>
                      <p className="mt-2 text-base md:text-[17px] text-[#4E544F] leading-relaxed">
                        {activeBook.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#181B19]/10 space-y-2.5 text-base">
                      <p>
                        <strong className="text-[#11241C]">Featured Characters:</strong>{' '}
                        <span className="text-[#4E544F]">{activeBook.characters}</span>
                      </p>
                      <p>
                        <strong className="text-[#11241C]">Visual Aesthetic:</strong>{' '}
                        <span className="text-[#4E544F]">{activeBook.aesthetic}</span>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#181B19]/10">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2">
                        Publishing &amp; Production Showcase
                      </p>
                      <ul className="space-y-1 text-base text-[#4E544F]">
                        {activeBook.productionShowcase.map((step) => (
                          <li key={step}>· {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Moved Original Creative IP Cards for This Story */}
                {allStoryIpIds.length > 0 && (
                  <div className="p-6 md:p-7 bg-[#FAF8F4]/60 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E]">
                          Original Creative IP · Worlds of Imagination
                        </p>
                        <h4 className="font-display text-xl sm:text-2xl font-medium text-[#11241C]">
                          Universe &amp; Character Consistency Cards
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        {hiddenStoryIpIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => restoreIpCards(hiddenStoryIpIds)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-[#181B19]/10 text-[#93512E] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Show Hidden ({hiddenStoryIpIds.length})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowIpCards((prev) => !prev)}
                          aria-expanded={showIpCards}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-[#181B19]/10 text-[#11241C] hover:bg-[#E3EAE3] transition-colors cursor-pointer"
                        >
                          {showIpCards ? (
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
                      {showIpCards && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: prefersReducedMotion ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden space-y-4"
                        >
                          {visibleBookUniverses.length + visibleBookCharacters.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 py-0.5">
                              {/* Small, Text-Only, Hideable Universe Cards */}
                              {visibleBookUniverses.map((universe) => {
                                const isSelected = selectedUniverseCard?.id === universe.id;
                                return (
                                  <article
                                    key={universe.id}
                                    onClick={() => {
                                      setSelectedCharacterCard(null);
                                      setSelectedUniverseCard(isSelected ? null : universe);
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedCharacterCard(null);
                                        setSelectedUniverseCard(isSelected ? null : universe);
                                      }
                                    }}
                                    className={`group cursor-pointer rounded-xl p-3.5 bg-white border transition-all flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E] ${
                                      isSelected
                                        ? 'border-[#93512E] ring-1 ring-[#93512E]/30 shadow-sm'
                                        : 'border-[#181B19]/12 hover:border-[#93512E]/50'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2">
                                        <p className="text-[11px] font-medium text-[#93512E] line-clamp-1">
                                          {universe.index} · Fantasy Universe
                                        </p>
                                        <button
                                          type="button"
                                          onClick={(e) => hideIpCard(universe.id, e)}
                                          aria-label={`Hide ${universe.title}`}
                                          title="Hide card"
                                          className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full text-[#5F7367] hover:text-[#11241C] hover:bg-[#181B19]/5 inline-flex items-center justify-center shrink-0 cursor-pointer"
                                        >
                                          <EyeOff className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <h5 className="font-display text-lg font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors mt-0.5 leading-snug">
                                        {universe.title}
                                      </h5>
                                      <p className="text-xs italic text-[#5F7367] mt-0.5 line-clamp-1">
                                        {universe.featuredStory}
                                      </p>
                                    </div>

                                    <div className="mt-2.5 pt-2 border-t border-[#181B19]/10 flex items-center justify-between text-xs">
                                      <span className="text-[#5F7367]">
                                        {universe.creativeElements.length} canon elements
                                      </span>
                                      <span className="font-medium text-[#11241C] group-hover:text-[#93512E]">
                                        {isSelected ? 'Close ↑' : 'View Details →'}
                                      </span>
                                    </div>
                                  </article>
                                );
                              })}

                              {/* Small, Text-Only, Hideable Character Cards */}
                              {visibleBookCharacters.map((char) => {
                                const isSelected = selectedCharacterCard?.id === char.id;
                                return (
                                  <article
                                    key={char.id}
                                    onClick={() => {
                                      setSelectedUniverseCard(null);
                                      setSelectedCharacterCard(isSelected ? null : char);
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedUniverseCard(null);
                                        setSelectedCharacterCard(isSelected ? null : char);
                                      }
                                    }}
                                    className={`group cursor-pointer rounded-xl p-3.5 bg-white border transition-all flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E] ${
                                      isSelected
                                        ? 'border-[#93512E] ring-1 ring-[#93512E]/30 shadow-sm'
                                        : 'border-[#181B19]/12 hover:border-[#93512E]/50'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2">
                                        <p className="text-[11px] font-medium text-[#93512E] line-clamp-1">
                                          Character Sheet
                                        </p>
                                        <button
                                          type="button"
                                          onClick={(e) => hideIpCard(char.id, e)}
                                          aria-label={`Hide ${char.name}`}
                                          title="Hide card"
                                          className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full text-[#5F7367] hover:text-[#11241C] hover:bg-[#181B19]/5 inline-flex items-center justify-center shrink-0 cursor-pointer"
                                        >
                                          <EyeOff className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <h5 className="font-display text-lg font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors mt-0.5 leading-snug">
                                        {char.name}
                                      </h5>
                                      <p className="text-xs text-[#5F7367] mt-0.5 line-clamp-1">{char.role}</p>
                                    </div>

                                    <div className="mt-2.5 pt-2 border-t border-[#181B19]/10 flex items-center justify-between">
                                      <div className="flex items-center gap-1" aria-label="Character palette">
                                        {char.palette.map((hex) => (
                                          <span
                                            key={hex}
                                            className="w-3 h-3 rounded-full border border-[#181B19]/15"
                                            style={{ backgroundColor: hex }}
                                          />
                                        ))}
                                      </div>
                                      <span className="text-xs font-medium text-[#11241C] group-hover:text-[#93512E]">
                                        {isSelected ? 'Close ↑' : 'View Sheet →'}
                                      </span>
                                    </div>
                                  </article>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="p-4 rounded-xl bg-white border border-[#181B19]/10 text-center text-sm text-[#4E544F]">
                              Cards for this story are hidden.{' '}
                              <button
                                type="button"
                                onClick={() => restoreIpCards(hiddenStoryIpIds)}
                                className="font-medium text-[#93512E] underline underline-offset-4 cursor-pointer"
                              >
                                Restore all
                              </button>
                            </div>
                          )}

                          {/* Expanded White Message Box with Small Thumbnail Image for Selected Universe Card */}
                          <AnimatePresence mode="wait">
                            {selectedUniverseCard && (
                              <motion.div
                                key={selectedUniverseCard.id}
                                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                                transition={{ duration: 0.2 }}
                                className="rounded-xl bg-white border border-[#181B19]/15 p-5 shadow-sm space-y-4"
                              >
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex items-start gap-4 min-w-0">
                                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shrink-0">
                                      {selectedUniverseCard.imageUrl ? (
                                        <EditorialImage
                                          src={selectedUniverseCard.imageUrl}
                                          alt={selectedUniverseCard.title}
                                          fallbackTitle={selectedUniverseCard.title}
                                          plateVariant={selectedUniverseCard.plateVariant}
                                          className="w-full h-full object-cover"
                                        />
                                      ) : (
                                        <CustomArtworkPlate
                                          variant={selectedUniverseCard.plateVariant}
                                          title={selectedUniverseCard.title}
                                        />
                                      )}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs font-medium text-[#93512E]">
                                        {selectedUniverseCard.index} · {selectedUniverseCard.subtitle}
                                      </p>
                                      <h5 className="font-display text-2xl font-medium text-[#11241C]">
                                        {selectedUniverseCard.title}
                                      </h5>
                                      <p className="font-display italic text-sm text-[#93512E] mt-0.5">
                                        {selectedUniverseCard.featuredStory}
                                      </p>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => setSelectedUniverseCard(null)}
                                    aria-label="Close universe card details"
                                    className="w-8 h-8 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <p className="text-base leading-relaxed text-[#4E544F]">
                                  {selectedUniverseCard.overview}
                                </p>

                                <div className="pt-3 border-t border-[#181B19]/10">
                                  <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2">
                                    Canon &amp; Creative Elements
                                  </p>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm sm:text-base text-[#181B19]">
                                    {selectedUniverseCard.creativeElements.map((el) => (
                                      <li key={el}>· {el}</li>
                                    ))}
                                  </ul>
                                </div>
                              </motion.div>
                            )}

                            {/* Expanded White Message Box with Small Thumbnail Image for Selected Character Card */}
                            {selectedCharacterCard && (
                              <motion.div
                                key={selectedCharacterCard.id}
                                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                                transition={{ duration: 0.2 }}
                                className="rounded-xl bg-white border border-[#181B19]/15 p-5 shadow-sm space-y-4"
                              >
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex items-start gap-4 min-w-0">
                                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shrink-0">
                                      {selectedCharacterCard.imageUrl ? (
                                        <EditorialImage
                                          src={selectedCharacterCard.imageUrl}
                                          alt={selectedCharacterCard.name}
                                          fallbackTitle={selectedCharacterCard.name}
                                          plateVariant={selectedCharacterCard.plateVariant}
                                          className="w-full h-full object-cover object-top"
                                        />
                                      ) : (
                                        <CustomArtworkPlate
                                          variant={selectedCharacterCard.plateVariant}
                                          title={selectedCharacterCard.name}
                                        />
                                      )}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs font-medium text-[#93512E]">
                                        {selectedCharacterCard.universe}
                                      </p>
                                      <h5 className="font-display text-2xl font-medium text-[#11241C]">
                                        {selectedCharacterCard.name}
                                      </h5>
                                      <p className="text-sm text-[#5F7367] mt-0.5">{selectedCharacterCard.role}</p>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => setSelectedCharacterCard(null)}
                                    aria-label="Close character card details"
                                    className="w-8 h-8 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base leading-relaxed text-[#4E544F] pt-3 border-t border-[#181B19]/10">
                                  <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                                      Personality &amp; Visual Identity
                                    </p>
                                    <p className="mt-1">
                                      {selectedCharacterCard.personality} {selectedCharacterCard.visualIdentity}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                                      Costume &amp; Accessory Development
                                    </p>
                                    <p className="mt-1">{selectedCharacterCard.costumeAndAccessories}</p>
                                  </div>

                                  <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11241C]">
                                      Facial Expressions &amp; Pose Explorations
                                    </p>
                                    <p className="mt-1">{selectedCharacterCard.expressionsAndPoses}</p>
                                  </div>

                                  <div className="p-3.5 rounded-lg bg-[#F7F7F5] border border-[#181B19]/10">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E]">
                                      Character Consistency Reference
                                    </p>
                                    <p className="mt-1 text-sm text-[#181B19]">
                                      {selectedCharacterCard.consistencyNotes}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
