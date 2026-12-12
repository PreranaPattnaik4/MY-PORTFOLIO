import React, { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import {
  CHILDRENS_STORYBOOKS,
  INDIAN_HERITAGE_COLLECTION,
  PANCHATANTRA_STORY,
  StorybookItem,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

export const StorybooksAndHeritage: React.FC = () => {
  const [activeBook, setActiveBook] = useState<StorybookItem | null>(null);

  useEffect(() => {
    if (!activeBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveBook(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeBook]);

  return (
    <>
      {/* SECTION 6: STORIES THAT BLOOM — CHILDREN'S BOOKS & ILLUSTRATED PUBLISHING */}
      <section id="storybooks" className="py-16 lg:py-24 bg-white border-t border-[#181B19]/10">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Children&apos;s Books &amp; Illustrated Publishing
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C] text-balance">
                STORIES THAT BLOOM — Children&apos;s Books &amp; Illustrated Publishing
              </h2>
            </div>
            <p className="text-sm text-[#4E544F] max-w-md leading-relaxed">
              Picture-book storytelling, watercolor interior explorations, character consistency, and page layout
              concepts designed for young readers and dreamers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHILDRENS_STORYBOOKS.map((book) => (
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
                className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B46B43]"
              >
                <div>
                  <div className="h-44 sm:h-48 w-full overflow-hidden bg-[#F4EFE6]">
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
                      <span className="truncate">{book.seriesOrFocus}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors">
                      {book.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E544F] line-clamp-2">{book.summary}</p>
                  </div>
                </div>

                <div className="px-4 md:px-5 pb-4 pt-3 border-t border-[#181B19]/8 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#5F7367] truncate">{book.statusNote}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#11241C] group-hover:text-[#B46B43] whitespace-nowrap shrink-0">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Inspect Book</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Storybook Production & Layout Modal */}
      {activeBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          className="fixed inset-0 z-50 bg-[#11241C]/82 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setActiveBook(null)}
        >
          <div
            className="w-full max-w-4xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/12 overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#F7F7F5] border-b border-[#181B19]/10">
              <p className="text-xs font-medium text-[#5F7367]">
                {activeBook.seriesOrFocus} · {activeBook.statusNote}
              </p>
              <button
                type="button"
                onClick={() => setActiveBook(null)}
                aria-label="Close storybook details"
                className="w-10 h-10 rounded-lg bg-white hover:bg-[#E5DEC9] text-[#11241C] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#F4EFE6] min-h-[280px]">
                {activeBook.imageUrl ? (
                  <EditorialImage
                    src={activeBook.imageUrl}
                    alt={activeBook.title}
                    fallbackTitle={activeBook.title}
                    plateVariant={activeBook.plateVariant}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CustomArtworkPlate variant={activeBook.plateVariant} title={activeBook.title} />
                )}
              </div>

              <div className="md:col-span-6 p-6 md:p-8 space-y-5">
                <div>
                  <h3 id="book-modal-title" className="font-display text-3xl font-medium text-[#11241C]">
                    {activeBook.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E544F] leading-relaxed">{activeBook.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#181B19]/10 space-y-3 text-sm">
                  <p>
                    <strong className="text-[#11241C]">Featured Characters:</strong>{' '}
                    <span className="text-[#4E544F]">{activeBook.characters}</span>
                  </p>
                  <p>
                    <strong className="text-[#11241C]">Visual Aesthetic:</strong>{' '}
                    <span className="text-[#4E544F]">{activeBook.aesthetic}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-[#181B19]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2.5">
                    Publishing &amp; Production Showcase
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#4E544F]">
                    {activeBook.productionShowcase.map((step) => (
                      <li key={step}>· {step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: ROOTED IN CULTURE — INDIAN HERITAGE & ARTISTIC STORYTELLING */}
      <section id="heritage" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Indian Heritage &amp; Folk Storytelling
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C] text-balance">
                ROOTED IN CULTURE — Indian Heritage &amp; Artistic Storytelling
              </h2>
            </div>
            <p className="text-sm text-[#4E544F] max-w-md leading-relaxed">
              Honoring traditional Odisha Pattachitra artistry, classical Indian portraiture, sacred monuments, and
              living cultural traditions.
            </p>
          </div>

          {/* Panchatantra & Vasudha Feature Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-12 items-stretch">
            {/* Panchatantra Pattachitra */}
            <article className="lg:col-span-7 rounded-2xl overflow-hidden floating-card flex flex-col">
              <div className="h-56 sm:h-64 w-full overflow-hidden bg-[#1D1714]">
                <EditorialImage
                  src={PANCHATANTRA_STORY.imageUrl}
                  alt={PANCHATANTRA_STORY.englishTitle}
                  fallbackTitle={PANCHATANTRA_STORY.englishTitle}
                  plateVariant="panchatantra"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#93512E]">{PANCHATANTRA_STORY.series}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C] mt-1">
                    {PANCHATANTRA_STORY.hindiTitle} | {PANCHATANTRA_STORY.englishTitle}
                  </h3>
                  <p className="text-xs text-[#5F7367] mt-1">{PANCHATANTRA_STORY.style}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E544F]">{PANCHATANTRA_STORY.description}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#181B19]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5F7367] mb-2">
                    13-Scene Narrative Progression
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#181B19]">
                    {PANCHATANTRA_STORY.scenesOverview.map((scene) => (
                      <li key={scene}>· {scene}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Vasudha Portrait */}
            <article className="lg:col-span-5 rounded-2xl overflow-hidden floating-card flex flex-col">
              <div className="h-56 sm:h-64 w-full overflow-hidden bg-[#261B14]">
                <EditorialImage
                  src="/src/assets/images/vasudha_heritage_portrait_1797059165057.jpg"
                  alt="Vasudha — Classical Indian Heritage Portrait"
                  fallbackTitle="Vasudha — Indian Heritage Storytelling"
                  plateVariant="vasudha"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#93512E]">Original Cultural Character Concept</p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C] mt-1">
                  Vasudha — Indian Heritage Storytelling
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4E544F]">
                  A classical Indian portrait study painted in warm golden ochre, amber, and antique copper hues—celebrating
                  handwoven textiles, heritage temple jewelry, and serene cultural dignity.
                </p>
              </div>
            </article>
          </div>

          {/* Indian Heritage Visual Collection — Wide Horizontal Cards */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C] mb-5">
              Indian Heritage Visual Collection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INDIAN_HERITAGE_COLLECTION.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl overflow-hidden floating-card grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 h-44 sm:h-full sm:min-h-[168px] w-full overflow-hidden bg-[#EFE2CE]">
                    {item.imageUrl ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        fallbackTitle={item.title}
                        plateVariant={item.plateVariant}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <CustomArtworkPlate variant={item.plateVariant} title={item.title} />
                    )}
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col justify-center">
                    <h4 className="font-display text-xl font-medium text-[#11241C]">{item.title}</h4>
                    <p className="text-xs font-medium text-[#93512E] mt-1">{item.subtitle}</p>
                    <p className="mt-2 text-xs text-[#4E544F] leading-relaxed">{item.notes}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
