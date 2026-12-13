import React, { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import {
  CHILDRENS_STORYBOOKS,
  StorybookItem,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

export const StorybooksSection: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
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
          Picture-book storytelling, watercolor interior explorations, character consistency, and page layout
          concepts designed for young readers and dreamers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E]"
          >
            <div>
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
            </div>

            <div className="px-4 md:px-5 pb-4 pt-3 border-t border-[#181B19]/10 flex items-center justify-between gap-3">
              <span className="text-sm text-[#5F7367]">{book.statusNote}</span>
              <span className="inline-flex items-center gap-1.5 text-base font-medium text-[#11241C] group-hover:text-[#93512E] whitespace-nowrap shrink-0">
                <BookOpen className="w-4 h-4" />
                <span>Inspect Book</span>
              </span>
            </div>
          </article>
        ))}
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

      {/* Storybook Production & Layout Modal */}
      {activeBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setActiveBook(null)}
        >
          <div
            className="w-full max-w-4xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto"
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
                className="w-10 h-10 rounded-lg bg-white border border-[#181B19]/10 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#F7F7F5] min-h-[280px]">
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
                  <p className="mt-2 text-base md:text-[17px] text-[#4E544F] leading-relaxed">{activeBook.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#181B19]/10 space-y-3 text-base md:text-[17px]">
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
                  <ul className="space-y-1.5 text-base md:text-[17px] text-[#4E544F]">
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
    </>
  );
};
