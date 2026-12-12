import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Layers, Maximize2, Pause, Play, X } from 'lucide-react';
import {
  AI_VIDEO_TOOLS_EXPLORED,
  GalleryWork,
  PETALS_STUDIO_DATA,
  VIDEO_EXPERIMENTS_CATEGORIES,
  VIDEO_PROJECTS,
  VISUAL_COLLECTIONS,
  VISUAL_GALLERY_WORKS,
  VisualCollectionFilter,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

export const VisualWorldsAndCinema: React.FC = () => {
  const [collectionFilter, setCollectionFilter] = useState<VisualCollectionFilter>('All Collections');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [activeVideoCategory, setActiveVideoCategory] = useState(VIDEO_EXPERIMENTS_CATEGORIES[0]);
  const [isSlatePlaying, setIsSlatePlaying] = useState(false);

  const filteredWorks = useMemo(() => {
    if (collectionFilter === 'All Collections') return VISUAL_GALLERY_WORKS;
    return VISUAL_GALLERY_WORKS.filter((work) => work.collection === collectionFilter);
  }, [collectionFilter]);

  const activeLightboxWork: GalleryWork | null =
    lightboxIdx !== null && filteredWorks[lightboxIdx] ? filteredWorks[lightboxIdx] : null;

  const activeVideoProject =
    VIDEO_PROJECTS.find((p) => p.category === activeVideoCategory) || VIDEO_PROJECTS[0];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filteredWorks.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredWorks.length) % filteredWorks.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, filteredWorks.length]);

  return (
    <>
      {/* SECTION 8: VISUAL WORLDS — AI ART & VISUAL DEVELOPMENT */}
      <section id="visual-development" className="py-12 lg:py-14 bg-[#0B120F] border-t border-[#FAF8F4]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#FAF8F4]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                Curated Exhibition · PETALS Master Painting Style
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                VISUAL WORLDS — AI Art &amp; Visual Development
              </h2>
            </div>
            <p className="text-sm text-[#C2C9C3] max-w-lg leading-relaxed">
              {PETALS_STUDIO_DATA.masterPaintingStyle} Click any artwork to open the full-screen gallery view.
            </p>
          </div>

          {/* Collection Filter Bar */}
          <div role="tablist" aria-label="Filter Visual Worlds gallery" className="flex flex-wrap gap-2 mb-7">
            {VISUAL_COLLECTIONS.map((col) => {
              const active = collectionFilter === col;
              return (
                <button
                  key={col}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setCollectionFilter(col);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#B46B43] text-[#FAF8F4]'
                      : 'bg-[#121C17] border border-[#FAF8F4]/10 text-[#C2C9C3] hover:bg-[#1B2A22] hover:text-[#FAF8F4]'
                  }`}
                >
                  {col}
                </button>
              );
            })}
          </div>

          {/* Wide 4-Column Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredWorks.map((work, idx) => (
              <figure
                key={work.id}
                onClick={() => setLightboxIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIdx(idx);
                  }
                }}
                className="group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C3A3]"
              >
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#17211D]">
                  {work.imageUrl ? (
                    <EditorialImage
                      src={work.imageUrl}
                      alt={`${work.title} — ${work.series}`}
                      fallbackTitle={work.title}
                      plateVariant={work.plateVariant}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <CustomArtworkPlate
                      variant={work.plateVariant}
                      title={work.title}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="pointer-events-none absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0B120F]/85 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <figcaption className="p-4">
                  <h3 className="font-display text-xl font-medium text-[#FAF8F4]">{work.title}</h3>
                  <p className="mt-0.5 text-xs text-[#95A69B]">
                    {work.series} · {work.technique}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Fullscreen Artwork Lightbox */}
        {activeLightboxWork && lightboxIdx !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen view: ${activeLightboxWork.title}`}
            className="fixed inset-0 z-50 bg-[#050A08]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8 text-[#FAF8F4]"
            onClick={() => setLightboxIdx(null)}
          >
            <div className="flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
              <div className="text-xs text-[#D9C3A3] flex items-center gap-2 min-w-0">
                <span className="font-mono tabular-nums">
                  {String(lightboxIdx + 1).padStart(2, '0')} / {String(filteredWorks.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activeLightboxWork.collection}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close fullscreen gallery"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FAF8F4]/10 hover:bg-[#FAF8F4]/20 text-[#FAF8F4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {filteredWorks.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + filteredWorks.length) % filteredWorks.length)}
                  aria-label="Previous artwork"
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FAF8F4]/10 hover:bg-[#FAF8F4]/20 text-[#FAF8F4] mr-4 transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="max-w-4xl w-full max-h-[70vh] rounded-xl overflow-hidden bg-[#121C17] border border-[#FAF8F4]/15 flex items-center justify-center">
                {activeLightboxWork.imageUrl ? (
                  <EditorialImage
                    src={activeLightboxWork.imageUrl}
                    alt={activeLightboxWork.title}
                    fallbackTitle={activeLightboxWork.title}
                    plateVariant={activeLightboxWork.plateVariant}
                    className="max-h-[70vh] w-auto object-contain mx-auto"
                  />
                ) : (
                  <div className="w-full h-[55vh]">
                    <CustomArtworkPlate variant={activeLightboxWork.plateVariant} title={activeLightboxWork.title} />
                  </div>
                )}
              </div>

              {filteredWorks.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredWorks.length)}
                  aria-label="Next artwork"
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FAF8F4]/10 hover:bg-[#FAF8F4]/20 text-[#FAF8F4] ml-4 transition-colors cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="max-w-3xl mx-auto w-full text-center space-y-1.5" onClick={(e) => e.stopPropagation()}>
              <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4]">
                {activeLightboxWork.title}
              </h3>
              <p className="text-xs text-[#D9C3A3]">
                {activeLightboxWork.series} · {activeLightboxWork.technique}
              </p>
              <p className="text-sm text-[#FAF8F4]/75 max-w-2xl mx-auto">{activeLightboxWork.notes}</p>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 9: FROM STILL IMAGINATION TO MOVING STORIES — AI VIDEO & ANIMATION */}
      <section id="video-animation" className="py-12 lg:py-14 bg-[#0B120F] text-[#EAE6DF] border-t border-[#FAF8F4]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#FAF8F4]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                AI Video, Animation &amp; Cinematic Production
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FAF8F4] text-balance">
                FROM STILL IMAGINATION TO MOVING STORIES
              </h2>
            </div>
            <p className="text-sm text-[#C2C9C3] max-w-lg leading-relaxed">
              Exploring storyboards, character motion, fantasy trailers, storybook animation, and sound experiments
              using playable video placeholders while reels remain in active development.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* 5 Production Categories */}
            <div className="lg:col-span-4 space-y-2.5">
              {VIDEO_EXPERIMENTS_CATEGORIES.map((category, idx) => {
                const active = activeVideoCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveVideoCategory(category);
                      setIsSlatePlaying(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl cursor-pointer flex items-center justify-between gap-4 border transition-colors ${
                      active
                        ? 'bg-[#B46B43] border-[#D99B72] text-[#FAF8F4] shadow-[0_14px_30px_-10px_rgba(180,107,67,0.35)]'
                        : 'floating-card floating-card-interactive text-[#EAE6DF]'
                    }`}
                  >
                    <div>
                      <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-[#FAF8F4]' : 'text-[#D99B72]'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm font-medium mt-0.5">{category}</p>
                    </div>
                    <Film className={`w-4 h-4 shrink-0 ${active ? 'text-[#FAF8F4]' : 'text-[#95A69B]'}`} />
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#FAF8F4]/10">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#D99B72] mb-1.5">
                  Tools Explored in Video &amp; Sound
                </p>
                <p className="text-xs leading-relaxed text-[#C2C9C3]">
                  {AI_VIDEO_TOOLS_EXPLORED.join(' · ')}
                </p>
              </div>
            </div>

            {/* Playable Video Placeholder Screening Stage */}
            <div className="lg:col-span-8 rounded-2xl overflow-hidden floating-card">
              <div className="relative h-[260px] sm:h-[320px] lg:h-[360px] w-full overflow-hidden bg-[#060B09]">
                {activeVideoProject.imageUrl ? (
                  <EditorialImage
                    src={activeVideoProject.imageUrl}
                    alt={activeVideoProject.title}
                    fallbackTitle={activeVideoProject.title}
                    plateVariant={activeVideoProject.plateVariant}
                    className={`w-full h-full object-cover transition-transform duration-[4500ms] ease-out ${
                      isSlatePlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                ) : (
                  <CustomArtworkPlate variant={activeVideoProject.plateVariant} title={activeVideoProject.title} />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B09]/92 via-transparent to-[#060B09]/45" />

                <div className="absolute top-4 inset-x-5 flex items-center justify-between text-xs text-[#D9C3A3]">
                  <span>{activeVideoProject.aspectLabel}</span>
                  <span>{activeVideoProject.placeholderStatus}</span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setIsSlatePlaying((prev) => !prev)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0B120F]/88 hover:bg-[#B46B43] text-[#FAF8F4] border border-[#FAF8F4]/25 backdrop-blur-sm transition-colors text-xs font-medium cursor-pointer"
                  >
                    {isSlatePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>
                      {isSlatePlaying ? 'Motion Slate Previewing (Placeholder)' : 'Play Video Placeholder Slate'}
                    </span>
                  </button>
                </div>

                <div className="absolute bottom-5 inset-x-6">
                  <p className="text-xs text-[#D9C3A3]">{activeVideoProject.disciplineFocus}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4] mt-0.5">
                    {activeVideoProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 md:p-6 space-y-4 bg-[#121C17] text-[#EAE6DF]">
                <p className="text-sm leading-[1.65] text-[#C2C9C3]">{activeVideoProject.concept}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#FAF8F4]/10">
                  <div>
                    <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#D99B72] mb-3 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Production Exploration Pipeline</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-[#C2C9C3]">
                      {activeVideoProject.pipeline.map((step, i) => (
                        <li key={step} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#D99B72] tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#D99B72] mb-3">
                      Camera, Lighting &amp; Storyboard Notes
                    </h4>
                    <ul className="space-y-2 text-sm text-[#C2C9C3]">
                      {activeVideoProject.cameraAndLightingNotes.map((note) => (
                        <li key={note} className="leading-relaxed">
                          · {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
