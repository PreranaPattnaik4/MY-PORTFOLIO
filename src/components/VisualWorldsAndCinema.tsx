import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Film, Layers, Pause, Play, X } from 'lucide-react';
import {
  AI_VIDEO_TOOLS_EXPLORED,
  ORIGINAL_CREATIVE_PROJECTS,
  ORIGINAL_PROJECT_FILTERS,
  OriginalCreativeProject,
  ProjectFilterGroup,
  VIDEO_EXPERIMENTS_CATEGORIES,
  VIDEO_PROJECTS,
} from '../data/creativeData';
import { CustomArtworkPlate, EditorialImage } from './ArtworkPlates';

export const VideoAnimationSection: React.FC = () => {
  const [activeVideoCategory, setActiveVideoCategory] = useState(VIDEO_EXPERIMENTS_CATEGORIES[0]);
  const [isSlatePlaying, setIsSlatePlaying] = useState(false);

  const activeVideoProject =
    VIDEO_PROJECTS.find((p) => p.category === activeVideoCategory) || VIDEO_PROJECTS[0];

  return (
    <section id="video-animation" className="py-12 lg:py-14 bg-white text-[#181B19] border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              AI Video, Animation &amp; Cinematic Production
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
              FROM STILL IMAGINATION TO MOVING STORIES
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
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
                      ? 'bg-[#11241C] border-[#11241C] text-[#FAF8F4] shadow-[0_14px_30px_-10px_rgba(17,36,28,0.28)]'
                      : 'floating-card floating-card-interactive text-[#11241C]'
                  }`}
                >
                  <div>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-[#D9C3A3]' : 'text-[#93512E]'}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-base font-medium mt-0.5">{category}</p>
                  </div>
                  <Film className={`w-4 h-4 shrink-0 ${active ? 'text-[#D9C3A3]' : 'text-[#5F7367]'}`} />
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-[#181B19]/10">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-1.5">
                Tools Explored in Video &amp; Sound
              </p>
              <p className="text-base leading-relaxed text-[#4E544F]">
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
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0B120F]/88 hover:bg-[#93512E] text-[#FAF8F4] border border-[#FAF8F4]/25 backdrop-blur-sm transition-colors text-xs font-medium cursor-pointer"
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

            <div className="p-5 md:p-6 space-y-4 bg-white text-[#181B19]">
              <p className="text-base md:text-[17px] leading-[1.65] text-[#4E544F]">{activeVideoProject.concept}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#181B19]/10">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-3 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Production Exploration Pipeline</span>
                  </h4>
                  <ul className="space-y-2 text-base text-[#4E544F]">
                    {activeVideoProject.pipeline.map((step, i) => (
                      <li key={step} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#93512E] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] uppercase text-[#93512E] mb-3">
                    Camera, Lighting &amp; Storyboard Notes
                  </h4>
                  <ul className="space-y-2 text-base text-[#4E544F]">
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
  );
};

export const VisualWorldsSection: React.FC = () => {
  const [filterGroup, setFilterGroup] = useState<ProjectFilterGroup>('All Projects');
  const [selectedProject, setSelectedProject] = useState<OriginalCreativeProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (filterGroup === 'All Projects') return ORIGINAL_CREATIVE_PROJECTS;
    return ORIGINAL_CREATIVE_PROJECTS.filter((project) => project.filterGroup === filterGroup);
  }, [filterGroup]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="my-projects" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        {/* MY PROJECTS Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              Original Creative Projects
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C]">
              MY PROJECTS
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-xl leading-relaxed">
            Seven original fantasy universes, character-driven stories, illustrated children&apos;s books, and
            AI-assisted visual development projects. Click any project to view its full creative dossier and workflow.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter Original Creative Projects" className="flex flex-wrap gap-2 mb-7">
          {ORIGINAL_PROJECT_FILTERS.map((tab) => {
            const active = filterGroup === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilterGroup(tab)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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

        {/* Projects Grid: Featured Project 01 + 3 + 3 on Desktop when All Projects is shown */}
        <div id="visual-development" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const isLeadFeature = filterGroup === 'All Projects' && idx === 0;
            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`group cursor-pointer rounded-2xl overflow-hidden floating-card floating-card-interactive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93512E] ${
                  isLeadFeature ? 'md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col justify-between'
                }`}
              >
                <div
                  className={
                    isLeadFeature
                      ? 'lg:col-span-5 h-60 sm:h-72 lg:h-full min-h-[280px] overflow-hidden bg-[#F7F7F5]'
                      : 'h-48 sm:h-52 w-full overflow-hidden bg-[#F7F7F5]'
                  }
                >
                  {project.imageUrl ? (
                    <EditorialImage
                      src={project.imageUrl}
                      alt={`${project.number} — ${project.title}`}
                      fallbackTitle={project.title}
                      plateVariant={project.plateVariant}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <CustomArtworkPlate
                      variant={project.plateVariant}
                      title={project.title}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <div
                  className={
                    isLeadFeature
                      ? 'lg:col-span-7 p-6 md:p-7 flex flex-col justify-between'
                      : 'p-5 md:p-6 flex-1 flex flex-col justify-between'
                  }
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F7367] mb-1.5">
                      <span className="font-mono font-semibold text-[#93512E]">{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{project.category}</span>
                    </div>

                    <h3
                      className={`font-display font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors ${
                        isLeadFeature ? 'text-2xl md:text-3xl' : 'text-2xl'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#93512E]">{project.creativeFocus}</p>

                    <div className="mt-3 space-y-2 text-base md:text-[17px] leading-[1.65] text-[#4E544F]">
                      {project.summary.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {project.characterSections && project.characterSections.length > 0 && (
                      <div className="mt-4 pt-3.5 border-t border-[#181B19]/10 space-y-2">
                        {project.characterSections.map((sec) => (
                          <p key={sec.heading} className="text-base text-[#181B19] leading-relaxed">
                            <strong className="font-semibold text-[#11241C]">{sec.heading}:</strong>{' '}
                            <span className="text-[#4E544F]">{sec.details.join(' · ')}</span>
                          </p>
                        ))}
                      </div>
                    )}

                    {project.projectStatus && (
                      <p className="mt-3 text-base font-medium text-[#93512E]">{project.projectStatus}</p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#181B19]/10 flex items-center justify-between gap-3">
                    <span className="text-sm text-[#5F7367] line-clamp-1">{project.creativeSkills}</span>
                    <span className="inline-flex items-center gap-1.5 text-base font-medium text-[#11241C] group-hover:text-[#93512E] whitespace-nowrap shrink-0">
                      <span>Inspect Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Original Creative Project Dossier Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#0B1410]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-5xl bg-white text-[#181B19] rounded-2xl border border-[#181B19]/15 overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#F7F7F5] border-b border-[#181B19]/10 shrink-0">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#93512E]">
                {selectedProject.number} · {selectedProject.category}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg bg-white border border-[#181B19]/10 hover:bg-[#11241C] hover:text-[#FAF8F4] text-[#11241C] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 aspect-[4/3]">
                  {selectedProject.imageUrl ? (
                    <EditorialImage
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      fallbackTitle={selectedProject.title}
                      plateVariant={selectedProject.plateVariant}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <CustomArtworkPlate variant={selectedProject.plateVariant} title={selectedProject.title} />
                  )}
                </div>

                <div className="md:col-span-7 space-y-3">
                  <h3 id="project-modal-title" className="font-display text-3xl md:text-4xl font-medium text-[#11241C]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-base font-medium text-[#93512E]">{selectedProject.creativeFocus}</p>
                  <div className="space-y-2.5 text-base md:text-[17px] leading-[1.68] text-[#4E544F]">
                    {selectedProject.summary.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  {selectedProject.creativeVision && (
                    <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-1">
                        Creative Vision
                      </p>
                      <p className="text-base text-[#181B19] leading-relaxed">{selectedProject.creativeVision}</p>
                    </div>
                  )}
                  {selectedProject.projectStatus && (
                    <p className="text-base font-semibold text-[#93512E] pt-1">
                      Project Status: <span className="font-normal text-[#181B19]">{selectedProject.projectStatus}</span>
                    </p>
                  )}
                </div>
              </div>

              {selectedProject.characterSections && selectedProject.characterSections.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-[#181B19]/10">
                  {selectedProject.characterSections.map((sec) => (
                    <div key={sec.heading} className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2">
                        {sec.heading}
                      </h4>
                      {sec.description && (
                        <p className="text-base text-[#4E544F] mb-1.5">{sec.description}</p>
                      )}
                      <ul className="space-y-1 text-base text-[#181B19]">
                        {sec.details.map((detail) => (
                          <li key={detail}>· {detail}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#181B19]/10">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2.5">
                    Creative Development
                  </h4>
                  <ul className="space-y-1.5 text-base md:text-[17px] text-[#4E544F]">
                    {selectedProject.creativeDevelopment.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2.5">
                    AI-Assisted Workflow
                  </h4>
                  <ol className="space-y-1.5 text-base md:text-[17px] text-[#4E544F]">
                    {selectedProject.aiAssistedWorkflow.map((step, i) => (
                      <li key={step} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#93512E] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {selectedProject.plannedOutputs && (
                <div className="pt-5 border-t border-[#181B19]/10">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-2.5">
                    Planned Creative Outputs
                  </h4>
                  <p className="text-base md:text-[17px] text-[#181B19]">
                    {selectedProject.plannedOutputs.join(' · ')}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-[#181B19]/10">
                <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-1">
                    Portfolio Presentation
                  </p>
                  <p className="text-base text-[#4E544F] leading-relaxed">
                    {selectedProject.portfolioPresentation}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-1">
                    Creative Skills
                  </p>
                  <p className="text-base text-[#181B19] leading-relaxed">{selectedProject.creativeSkills}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
