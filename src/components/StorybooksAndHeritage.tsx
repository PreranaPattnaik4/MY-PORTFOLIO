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
      <section id="storybooks" className="py-12 lg:py-14 bg-[#0B120F] border-t border-[#FAF8F4]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#FAF8F4]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                Children&apos;s Books &amp; Illustrated Publishing
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                STORIES THAT BLOOM — Children&apos;s Books &amp; Illustrated Publishing
              </h2>
            </div>
            <p className="text-sm text-[#C2C9C3] max-w-lg leading-relaxed">
              Picture-book storytelling, watercolor interior explorations, character consistency, and page layout
              concepts designed for young readers and dreamers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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
                className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C3A3]"
              >
                <div>
                  <div className="h-44 sm:h-48 w-full overflow-hidden bg-[#17211D]">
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
                    <div className="flex items-center gap-2 text-xs text-[#95A69B] mb-1.5">
                      <span className="font-mono text-[#D99B72] tabular-nums">{book.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{book.seriesOrFocus}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#FAF8F4] group-hover:text-[#D9C3A3] transition-colors">
                      {book.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C2C9C3]">{book.summary}</p>
                  </div>
                </div>

                <div className="px-4 md:px-5 pb-4 pt-3 border-t border-[#FAF8F4]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#95A69B]">{book.statusNote}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4] group-hover:text-[#D9C3A3] whitespace-nowrap shrink-0">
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
          className="fixed inset-0 z-50 bg-[#050A08]/88 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setActiveBook(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#121C17] text-[#EAE6DF] rounded-2xl border border-[#D9C3A3]/20 overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B120F] border-b border-[#FAF8F4]/10">
              <p className="text-xs font-medium text-[#95A69B]">
                {activeBook.seriesOrFocus} · {activeBook.statusNote}
              </p>
              <button
                type="button"
                onClick={() => setActiveBook(null)}
                aria-label="Close storybook details"
                className="w-10 h-10 rounded-lg bg-[#16221C] hover:bg-[#B46B43] text-[#FAF8F4] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#17211D] min-h-[280px]">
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
                  <h3 id="book-modal-title" className="font-display text-3xl font-medium text-[#FAF8F4]">
                    {activeBook.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#C2C9C3] leading-relaxed">{activeBook.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#FAF8F4]/10 space-y-3 text-sm">
                  <p>
                    <strong className="text-[#FAF8F4]">Featured Characters:</strong>{' '}
                    <span className="text-[#C2C9C3]">{activeBook.characters}</span>
                  </p>
                  <p>
                    <strong className="text-[#FAF8F4]">Visual Aesthetic:</strong>{' '}
                    <span className="text-[#C2C9C3]">{activeBook.aesthetic}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-[#FAF8F4]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B72] mb-2.5">
                    Publishing &amp; Production Showcase
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#C2C9C3]">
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
      <section id="heritage" className="py-12 lg:py-14 bg-[#0B120F] border-t border-[#FAF8F4]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#FAF8F4]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                Indian Heritage &amp; Folk Storytelling
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                ROOTED IN CULTURE — Indian Heritage &amp; Artistic Storytelling
              </h2>
            </div>
            <p className="text-sm text-[#C2C9C3] max-w-lg leading-relaxed">
              Honoring traditional Odisha Pattachitra artistry, classical Indian portraiture, sacred monuments, and
              living cultural traditions.
            </p>
          </div>

          {/* Panchatantra & Vasudha Feature Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-9 items-stretch">
            {/* Panchatantra Pattachitra */}
            <article className="lg:col-span-7 rounded-2xl overflow-hidden floating-card flex flex-col">
              <div className="h-52 sm:h-60 w-full overflow-hidden bg-[#1D1714]">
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
                  <p className="text-xs font-medium text-[#D99B72]">{PANCHATANTRA_STORY.series}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4] mt-1">
                    {PANCHATANTRA_STORY.hindiTitle} | {PANCHATANTRA_STORY.englishTitle}
                  </h3>
                  <p className="text-xs text-[#95A69B] mt-1">{PANCHATANTRA_STORY.style}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C2C9C3]">{PANCHATANTRA_STORY.description}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#FAF8F4]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#95A69B] mb-2">
                    13-Scene Narrative Progression
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#EAE6DF]">
                    {PANCHATANTRA_STORY.scenesOverview.map((scene) => (
                      <li key={scene}>· {scene}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Vasudha Portrait */}
            <article className="lg:col-span-5 rounded-2xl overflow-hidden floating-card flex flex-col">
              <div className="h-56 sm:h-64 lg:h-72 w-full overflow-hidden bg-[#261B14]">
                <EditorialImage
                  src="/src/assets/images/vasudha_heritage_portrait_1797059165057.jpg"
                  alt="Vasudha — Classical Indian Heritage Portrait"
                  fallbackTitle="Vasudha — Indian Heritage Storytelling"
                  plateVariant="vasudha"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#D99B72]">Original Cultural Character Concept</p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4] mt-1">
                  Vasudha — Indian Heritage Storytelling
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C2C9C3]">
                  A classical Indian portrait study painted in warm golden ochre, amber, and antique copper hues—celebrating
                  handwoven textiles, heritage temple jewelry, and serene cultural dignity.
                </p>
              </div>
            </article>
          </div>

          {/* Indian Heritage Visual Collection — Wide Horizontal Cards */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4] mb-4">
              Indian Heritage Visual Collection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {INDIAN_HERITAGE_COLLECTION.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl overflow-hidden floating-card grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 h-44 sm:h-full sm:min-h-[160px] w-full overflow-hidden bg-[#1D1714]">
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
                  <div className="sm:col-span-7 p-4 md:p-5 flex flex-col justify-center">
                    <h4 className="font-display text-xl font-medium text-[#FAF8F4]">{item.title}</h4>
                    <p className="text-xs font-medium text-[#D99B72] mt-1">{item.subtitle}</p>
                    <p className="mt-2 text-xs text-[#C2C9C3] leading-relaxed">{item.notes}</p>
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
