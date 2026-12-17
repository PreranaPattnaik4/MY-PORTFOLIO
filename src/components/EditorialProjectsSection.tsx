import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, Maximize2, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_EDITORIAL_PROJECTS, EditorialProjectItem } from '../data/creativeData';

interface EditorialProjectCardProps {
  project: EditorialProjectItem;
  onExplore: (project: EditorialProjectItem) => void;
}

export const EditorialProjectCard: React.FC<EditorialProjectCardProps> = ({ project, onExplore }) => {
  return (
    <article className="group rounded-2xl floating-card floating-card-interactive p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch bg-white">
      {/* 1. Prominent Magazine Cover Thumbnail with Refined 3:4 Ratio */}
      <div className="w-full sm:w-52 md:w-56 shrink-0">
        <button
          type="button"
          onClick={() => onExplore(project)}
          aria-label={`Inspect ${project.title} full showcase`}
          className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shadow-sm block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
        >
          <img
            src={project.coverImageUrl}
            alt={project.coverAlt}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>
      </div>

      {/* 2. Concise Editorial Project Information */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-mono font-semibold text-[#93512E]">Project {project.index}</span>
            <span aria-hidden="true" className="text-[#5F7367]">·</span>
            <span className="font-medium uppercase tracking-[0.12em] text-[#5F7367]">{project.category}</span>
          </div>

          <div>
            <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#11241C] group-hover:text-[#93512E] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[#93512E] mt-0.5">{project.subtitle}</p>
            <p className="text-xs tracking-[0.14em] uppercase text-[#5F7367] mt-1">
              {project.taglineLines[0]}
            </p>
          </div>

          <p className="text-base leading-relaxed text-[#4E544F]">{project.shortDescription}</p>

          {/* 3. Concise Skills / Discipline Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Project skills">
            {project.skillsTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 text-xs font-medium text-[#11241C]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 4. Explore Project Action Button */}
        <div className="pt-3 border-t border-[#181B19]/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#5F7367]">
            {project.metadata.projectType} · {project.metadata.portfolioCategory}
          </span>
          <button
            type="button"
            onClick={() => onExplore(project)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#11241C] hover:bg-[#93512E] text-[#FAF8F4] text-sm font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
          >
            <span>Explore Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

interface LightboxMedia {
  src: string;
  alt: string;
  caption: string;
  tag?: string;
}

interface EditorialProjectModalProps {
  project: EditorialProjectItem | null;
  onClose: () => void;
}

export const EditorialProjectModal: React.FC<EditorialProjectModalProps> = ({ project, onClose }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeGalleryId, setActiveGalleryId] = useState<string>('all');
  const [expandedMedia, setExpandedMedia] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    setActiveGalleryId('all');
    setExpandedMedia(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (expandedMedia) {
          setExpandedMedia(null);
        } else {
          onClose();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, expandedMedia]);

  const visibleGalleries =
    project?.visualGalleries?.filter((group) => activeGalleryId === 'all' || group.id === activeGalleryId) ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-[#0B1410]/78 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-[96vw] max-w-[1400px] max-h-[92vh] bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 lg:px-8 py-4 bg-white border-b border-[#181B19]/10 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5 text-xs min-w-0">
                <span className="font-mono font-semibold uppercase tracking-[0.12em] text-[#93512E]">
                  Project {project.index}
                </span>
                <span aria-hidden="true" className="text-[#5F7367]">·</span>
                <span className="font-medium text-[#11241C] truncate">
                  {project.title} — {project.subtitle}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} project showcase`}
                className="w-10 h-10 rounded-full bg-white border border-[#181B19]/15 hover:bg-[#11241C] hover:border-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Editorial Presentation */}
            <div className="flex-1 overflow-y-auto bg-white p-5 sm:p-7 lg:p-10 space-y-8">
              {/* Hero Showcase: Cover + Metadata + Virtual Fashion Muse */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-8 border-b border-[#181B19]/10 items-start">
                <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                  <figure className="rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shadow-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMedia({
                          src: project.coverImageUrl,
                          alt: project.coverAlt,
                          caption:
                            project.id === 'virtual-muse'
                              ? `${project.museFeature.name} · Model Identity Portrait`
                              : 'Issue 02 Cover · Spring 2027',
                          tag: project.title,
                        })
                      }
                      className="aspect-[3/4] w-full overflow-hidden block relative group/img cursor-pointer"
                      aria-label={`Expand ${project.title} primary image`}
                    >
                      <img
                        src={project.coverImageUrl}
                        alt={project.coverAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="px-3 py-2 text-[11px] font-medium text-[#11241C] border-t border-[#181B19]/10">
                      {project.id === 'virtual-muse'
                        ? `${project.museFeature.name} · Model Identity`
                        : 'Issue 02 Cover · Spring 2027'}
                    </figcaption>
                  </figure>

                  <figure className="rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 shadow-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMedia({
                          src: project.museFeature.imageUrl,
                          alt: project.museFeature.imageAlt,
                          caption: `${project.museFeature.name} · Virtual Muse`,
                          tag: project.museFeature.role,
                        })
                      }
                      className="aspect-[3/4] w-full overflow-hidden block relative group/img cursor-pointer"
                      aria-label={`Expand ${project.museFeature.name} portrait`}
                    >
                      <img
                        src={project.museFeature.imageUrl}
                        alt={project.museFeature.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="px-3 py-2 text-[11px] font-medium text-[#11241C] border-t border-[#181B19]/10">
                      {project.museFeature.name} · Virtual Muse
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#93512E]">
                      {project.taglineLines[0]}
                    </p>
                    <h3
                      id="editorial-modal-title"
                      className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#11241C]"
                    >
                      {project.title}
                    </h3>
                    <p className="font-display italic text-xl text-[#93512E]">{project.subtitle}</p>
                  </div>

                  <p className="text-base md:text-[17px] leading-[1.72] text-[#4E544F]">
                    {project.shortDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93512E]">
                        Project Type
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#11241C]">{project.metadata.projectType}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93512E]">
                        Portfolio Category
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#11241C]">
                        {project.metadata.portfolioCategory}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93512E]">
                        Industry
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#11241C]">{project.metadata.industry}</p>
                    </div>

                    {project.metadata.featuredModel && (
                      <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#181B19]/10">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93512E]">
                          Featured Virtual Model
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#11241C]">{project.metadata.featuredModel}</p>
                      </div>
                    )}

                    {project.metadata.editorialFeature && (
                      <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#181B19]/10 sm:col-span-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93512E]">
                          Editorial Feature
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#11241C]">{project.metadata.editorialFeature}</p>
                      </div>
                    )}
                  </div>

                  {project.creativeDirectionPillars && project.creativeDirectionPillars.length > 0 && (
                    <div className="pt-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7367] mb-2">
                        Signature Aesthetic Direction
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.creativeDirectionPillars.map((pillar) => (
                          <span
                            key={pillar}
                            className="px-3 py-1 rounded-md bg-white border border-[#181B19]/12 text-xs font-medium text-[#11241C]"
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Erica Rose — Signature Virtual Fashion Muse Spotlight */}
              <section className="p-5 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#181B19]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 max-w-[260px] mx-auto lg:max-w-none w-full">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-white border border-[#181B19]/10 shadow-sm">
                    <img
                      src={project.museFeature.imageUrl}
                      alt={project.museFeature.imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                    Signature Creative Element
                  </p>
                  <h4 className="font-display text-3xl font-medium text-[#11241C]">
                    {project.museFeature.name} — {project.museFeature.role}
                  </h4>
                  <p className="text-base md:text-[17px] leading-[1.7] text-[#4E544F]">
                    {project.museFeature.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 pt-2 text-sm sm:text-base text-[#11241C]">
                    {project.museFeature.traits.map((trait) => (
                      <li key={trait}>· {trait}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Editorial Narrative & Visual Showcase Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {project.sections.map((section) => (
                  <section
                    key={section.id}
                    className={`p-5 sm:p-6 rounded-2xl bg-white border border-[#181B19]/10 space-y-3 ${
                      section.galleryImages ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                      {section.heading}
                    </h4>

                    {section.paragraphs?.map((para) => (
                      <p key={para} className="text-base leading-[1.7] text-[#4E544F]">
                        {para}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-1.5 pt-1 text-sm sm:text-base text-[#181B19]">
                        {section.bullets.map((b) => (
                          <li key={b.text} className="leading-relaxed">
                            · {b.label ? <strong className="font-semibold text-[#11241C]">{b.label}: </strong> : null}
                            {b.text}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.galleryImages && section.galleryImages.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {section.galleryImages.map((img) => (
                          <figure
                            key={img.caption}
                            className="rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 group/card"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedMedia({
                                  src: img.src,
                                  alt: img.alt,
                                  caption: img.caption,
                                  tag: section.heading,
                                })
                              }
                              className="aspect-[3/4] max-h-[420px] w-full overflow-hidden block relative cursor-pointer"
                              aria-label={`Expand ${img.caption}`}
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.03]"
                              />
                            </button>
                            <figcaption className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#11241C] border-t border-[#181B19]/10 bg-white">
                              {img.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Categorized Visual Galleries with Expandable Lightbox */}
              {project.visualGalleries && project.visualGalleries.length > 0 && (
                <section className="pt-6 border-t border-[#181B19]/10 space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                        Visual Galleries &amp; Editorial Lookbook
                      </p>
                      <h4 className="font-display text-3xl font-medium text-[#11241C] mt-1">
                        {project.museFeature.name} — Multi-Category Visual Portfolio
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter visual gallery categories">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeGalleryId === 'all'}
                        onClick={() => setActiveGalleryId('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          activeGalleryId === 'all'
                            ? 'bg-[#11241C] text-[#FAF8F4] border-[#11241C]'
                            : 'bg-[#F7F7F5] text-[#11241C] border-[#181B19]/12 hover:border-[#93512E]'
                        }`}
                      >
                        All Galleries
                      </button>
                      {project.visualGalleries.map((group) => (
                        <button
                          key={group.id}
                          type="button"
                          role="tab"
                          aria-selected={activeGalleryId === group.id}
                          onClick={() => setActiveGalleryId(group.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            activeGalleryId === group.id
                              ? 'bg-[#11241C] text-[#FAF8F4] border-[#11241C]'
                              : 'bg-[#F7F7F5] text-[#11241C] border-[#181B19]/12 hover:border-[#93512E]'
                          }`}
                        >
                          {group.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {visibleGalleries.map((group) => (
                      <div
                        key={group.id}
                        className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F4] border border-[#181B19]/10 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#181B19]/10 pb-3">
                          <h5 className="font-display text-2xl font-medium text-[#11241C]">{group.title}</h5>
                          <p className="text-xs sm:text-sm text-[#5F7367]">{group.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {group.items.map((item) =>
                            item.src ? (
                              <figure
                                key={`${group.id}-${item.caption}`}
                                className="rounded-xl overflow-hidden bg-white border border-[#181B19]/10 shadow-xs group/gallery"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedMedia({
                                      src: item.src!,
                                      alt: item.alt,
                                      caption: item.caption,
                                      tag: `${group.title} · ${item.tag}`,
                                    })
                                  }
                                  className="aspect-[3/4] max-h-[460px] w-full overflow-hidden block relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
                                  aria-label={`Expand ${item.caption}`}
                                >
                                  <img
                                    src={item.src}
                                    alt={item.alt}
                                    loading="lazy"
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/gallery:scale-[1.03]"
                                  />
                                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/92 backdrop-blur-xs text-[11px] font-medium text-[#11241C] border border-[#181B19]/12 shadow-xs opacity-90 group-hover/gallery:opacity-100 transition-opacity">
                                    <Maximize2 className="w-3 h-3 text-[#93512E]" />
                                    <span>Expand</span>
                                  </span>
                                </button>
                                <figcaption className="px-4 py-3 border-t border-[#181B19]/10 flex items-center justify-between gap-3 bg-white">
                                  <span className="text-xs sm:text-sm font-medium text-[#11241C]">{item.caption}</span>
                                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#93512E] shrink-0">
                                    {item.tag}
                                  </span>
                                </figcaption>
                              </figure>
                            ) : (
                              <div
                                key={`${group.id}-${item.caption}`}
                                className="rounded-xl bg-white border border-[#181B19]/10 p-5 flex flex-col justify-between gap-4"
                              >
                                <div className="space-y-2.5">
                                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                                    {item.tag}
                                  </span>
                                  <h6 className="font-display text-xl font-medium text-[#11241C]">{item.caption}</h6>
                                  {item.stylingNotes && (
                                    <p className="text-sm leading-relaxed text-[#4E544F]">{item.stylingNotes}</p>
                                  )}
                                </div>
                                {item.palette && item.palette.length > 0 && (
                                  <div className="pt-3 border-t border-[#181B19]/10 flex items-center justify-between gap-3">
                                    <span className="text-[11px] uppercase tracking-wider text-[#5F7367]">
                                      Editorial Colour Palette
                                    </span>
                                    <div className="flex items-center gap-1.5" aria-label="Editorial colour swatches">
                                      {item.palette.map((hex) => (
                                        <span
                                          key={hex}
                                          title={hex}
                                          className="w-5 h-5 rounded-full border border-[#181B19]/15"
                                          style={{ backgroundColor: hex }}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Creative Deliverables */}
              <section className="pt-6 border-t border-[#181B19]/10 space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#93512E]" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                    Creative Deliverables
                  </h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.deliverables.map((item) => (
                    <div key={item.title} className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <h5 className="text-sm font-semibold text-[#11241C]">{item.title}</h5>
                      <p className="mt-1 text-sm text-[#4E544F] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills & Tools Demonstrated */}
              <section className="pt-6 border-t border-[#181B19]/10 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#93512E]" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                    {project.id === 'virtual-muse'
                      ? '12. Professional Skills Demonstrated'
                      : 'Skills & Tools Demonstrated'}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.capabilitiesAndTools.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 text-sm font-medium text-[#11241C]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              {/* 13. Project Outcome (if provided) + Closing Statement */}
              <section className="pt-6 border-t border-[#181B19]/10 space-y-4">
                {project.projectOutcome && project.projectOutcome.length > 0 && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F4] border border-[#181B19]/10 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#93512E]" />
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93512E]">
                        13. Project Outcome
                      </h4>
                    </div>
                    {project.projectOutcome.map((outcome) => (
                      <p key={outcome} className="text-base leading-[1.7] text-[#4E544F]">
                        {outcome}
                      </p>
                    ))}
                  </div>
                )}

                <p className="pt-2 font-display italic text-xl text-[#11241C] text-right">
                  {project.metadata.closingStatement}
                </p>
              </section>
            </div>

            {/* Lightbox Image Expansion Overlay */}
            <AnimatePresence>
              {expandedMedia && (
                <motion.div
                  key="gallery-lightbox"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setExpandedMedia(null)}
                  className="absolute inset-0 z-30 bg-[#0B1410]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
                  role="dialog"
                  aria-modal="true"
                  aria-label={expandedMedia.caption}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-4xl w-full max-h-full bg-white rounded-2xl overflow-hidden border border-[#181B19]/15 shadow-2xl flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#181B19]/10 bg-white">
                      <div className="min-w-0">
                        {expandedMedia.tag && (
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93512E] truncate">
                            {expandedMedia.tag}
                          </p>
                        )}
                        <p className="text-sm font-medium text-[#11241C] truncate">{expandedMedia.caption}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedMedia(null)}
                        aria-label="Close expanded image preview"
                        className="w-9 h-9 rounded-full border border-[#181B19]/15 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="bg-[#F7F7F5] flex items-center justify-center p-3 sm:p-6 overflow-auto max-h-[76vh]">
                      <img
                        src={expandedMedia.src}
                        alt={expandedMedia.alt}
                        className="max-h-[70vh] w-auto object-contain rounded-lg shadow-sm"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const EditorialProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<EditorialProjectItem | null>(null);

  return (
    <section
      id="brand-editorial-projects"
      className="scroll-mt-20 py-12 lg:py-14 bg-white border-t border-[#181B19]/10"
    >
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              Brand &amp; Digital Design · Editorial Showcase
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
              Fashion Publishing &amp; Editorial Studio Projects
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-xl leading-relaxed">
            Self-initiated luxury brand identity, magazine art direction, virtual model development, and AI-assisted
            editorial storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {BRAND_EDITORIAL_PROJECTS.map((project) => (
            <EditorialProjectCard
              key={project.id}
              project={project}
              onExplore={(item) => setActiveProject(item)}
            />
          ))}
        </div>
      </div>

      <EditorialProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
