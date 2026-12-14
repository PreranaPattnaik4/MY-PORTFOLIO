import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import {
  ARTIST_PROFILE,
  PORTFOLIO_NAV_LANDMARKS,
  SKILLS_SUMMARY,
} from '../data/creativeData';
import { EditorialImage } from './ArtworkPlates';

interface HeroAndJourneyProps {
  onExploreWork: () => void;
  onContact: () => void;
}

export const HeroAndJourney: React.FC<HeroAndJourneyProps> = ({ onExploreWork, onContact }) => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 44]);

  return (
    <>
      {/* SECTION 1: HERO */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[calc(100vh-1rem)] pt-20 pb-8 lg:pt-24 lg:pb-10 flex flex-col justify-between bg-white overflow-hidden"
      >
        <div className="relative w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Typographic Identity */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-1 lg:py-2"
            >
              <div>
                <p className="text-base font-medium text-[#5F7367] mb-3">
                  {ARTIST_PROFILE.roles.join(' · ')}
                </p>

                <h1 className="font-display text-[clamp(2.6rem,4.8vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#11241C] text-balance max-w-3xl">
                  {ARTIST_PROFILE.fullName}
                </h1>

                <p className="mt-3 font-display italic text-2xl md:text-3xl text-[#93512E]">
                  Generative AI Creative Production &amp; Visual Development
                </p>

                <blockquote className="mt-5 text-[17px] md:text-[20px] leading-[1.65] text-[#4E544F] max-w-[65ch]">
                  &ldquo;{ARTIST_PROFILE.philosophy}&rdquo;
                </blockquote>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-[#5F7367]">
                  <span>
                    Personal Artist Brand:{' '}
                    <a
                      href={ARTIST_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#11241C] hover:text-[#93512E] underline underline-offset-4"
                    >
                      petals.illustrations
                    </a>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Creative Studio:{' '}
                    <a href="#creative-projects" className="font-medium text-[#11241C] hover:text-[#93512E] underline underline-offset-4">
                      PETALS Creative Studio
                    </a>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    LinkedIn:{' '}
                    <a
                      href={ARTIST_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#11241C] hover:text-[#93512E] underline underline-offset-4"
                    >
                      prerana-pattnaik
                    </a>
                  </span>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#181B19]/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#11241C] hover:bg-[#93512E] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
                >
                  <span>Explore My Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#11241C] bg-white hover:bg-[#F7F7F5] border border-[#181B19]/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
                >
                  <span>Collaborate</span>
                  <ArrowRight className="w-4 h-4 text-[#93512E]" />
                </button>
              </div>
            </motion.div>

            {/* Right Portrait Frame */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative flex items-center"
            >
              <motion.div
                style={{ y: portraitY }}
                className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] rounded-2xl overflow-hidden floating-card"
              >
                <EditorialImage
                  src={ARTIST_PROFILE.heroPortrait}
                  alt="Portrait of Prerana Kailash Pattnaik in her botanical art studio"
                  fallbackTitle={ARTIST_PROFILE.fullName}
                  plateVariant="botanical"
                  className="w-full h-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080E0B]/88 via-[#080E0B]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-[#FAF8F4]">
                  <div>
                    <p className="font-display text-xl font-medium">Prerana Kailash Pattnaik</p>
                    <p className="text-xs text-[#D9C3A3] mt-0.5">Generative AI Creative Specialist · AI Visual Development Artist</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Full Portfolio Directory Bar below the Hero Split */}
        <nav
          aria-label="Portfolio Sections Directory"
          className="relative w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 mt-6 pt-4 border-t border-[#181B19]/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-sm md:text-[15px] text-[#11241C]">
            {PORTFOLIO_NAV_LANDMARKS.map((landmark) => (
              <a
                key={landmark.id}
                href={`#${landmark.id}`}
                className="hover:text-[#93512E] transition-colors font-bold whitespace-nowrap"
              >
                {landmark.label}
              </a>
            ))}
          </div>
        </nav>
      </section>

      {/* SECTION 2: ABOUT — ARTIST & CREATIVE DIRECTOR POSITIONING */}
      <section id="about" className="scroll-mt-20 py-10 lg:py-12 bg-white border-y border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              About &amp; Positioning
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.08] text-[#11241C] text-balance">
              Artist Sensibility Meets Generative Visual Direction
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-4 text-[17px] leading-[1.68] text-[#4E544F]">
            <p className="text-[#181B19]">
              My creative practice unites hand-painted artistic intuition, character and narrative worldbuilding, and
              emerging Generative AI workflows. As a self-taught illustrator and the Founder &amp; Creative Director of{' '}
              <strong className="font-semibold text-[#11241C]">PETALS Creative Studio</strong>, I approach AI not as a
              replacement for human artistry, but as a responsive canvas for visual development, storytelling, and
              cinematic exploration.
            </p>
            <p>
              From intimate botanical watercolors under <strong className="font-semibold text-[#11241C]">petals.illustrations</strong>{' '}
              to original fantasy sagas, children&apos;s picture-book concepts, Indian cultural heritage art, and AI
              video production experiments, every project is rooted in story first—preserving warmth, painterly texture,
              and character soul.
            </p>

            <div className="pt-4 border-t border-[#181B19]/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-base">
              <div>
                <p className="font-semibold text-[17px] text-[#11241C]">Visual Development</p>
                <p className="mt-1 text-base text-[#5F7367] leading-relaxed">
                  Fantasy universes, environment keys, color scripts &amp; watercolor-gouache hybrids.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[17px] text-[#11241C]">Character &amp; Storybook IP</p>
                <p className="mt-1 text-base text-[#5F7367] leading-relaxed">
                  Consistent character sheets, children&apos;s picture books &amp; heritage storytelling.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[17px] text-[#11241C]">AI Cinema &amp; Branding</p>
                <p className="mt-1 text-base text-[#5F7367] leading-relaxed">
                  Storyboards, moving-image studies, studio identities &amp; creative campaigns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE CREATIVE PRACTICE — CREATIVE EXPERTISE */}
      <section id="creative-expertise" className="py-10 lg:py-12 bg-white border-b border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
                Core Creative Practice
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.08] text-[#11241C] text-balance">
                Creative Expertise
              </h2>
            </div>

            <div className="p-4 md:p-5 rounded-xl floating-card">
              <p className="font-display text-xl md:text-2xl font-semibold leading-snug text-[#11241C]">
                My approach: Artistry <span className="text-[#93512E]">×</span> Technology{' '}
                <span className="text-[#93512E]">×</span> Imagination.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4 text-[17px] leading-[1.68] text-[#4E544F]">
            <p className="text-[#181B19]">
              I bring together artistic foundations, Generative AI technologies and visual storytelling to transform
              creative ideas into compelling visual experiences.
            </p>
            <p>
              From AI-powered image creation and character development to animation, cinematic video production and
              digital illustration, my practice combines creative experimentation with evolving technologies.
            </p>

            <div className="pt-4 border-t border-[#181B19]/10 grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-3 text-base font-medium text-[#11241C]">
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">AI-Powered Image Creation</div>
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">Character Development</div>
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">Animation</div>
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">Cinematic Video Production</div>
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">Digital Illustration</div>
              <div className="py-1.5 border-l-2 border-[#93512E]/60 pl-3">AI Prototyping &amp; Development</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MULTIDISCIPLINARY CAPABILITIES — SKILLS SUMMARY */}
      <section id="skills-summary" className="py-10 lg:py-12 bg-white border-b border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-1.5">
                Multidisciplinary Capabilities
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#11241C]">
                {SKILLS_SUMMARY.heading}
              </h2>
            </div>
            <p className="lg:col-span-8 text-base md:text-[17px] leading-[1.65] text-[#181B19] font-medium">
              {SKILLS_SUMMARY.lead}
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                label: 'GENERATIVE AI & CREATIVE PRODUCTION',
                columns: 'grid-cols-1 md:grid-cols-3',
                start: 0,
                end: 3,
              },
              {
                label: 'CREATIVE TECHNOLOGY TOOLKIT',
                columns: 'grid-cols-1',
                start: 3,
                end: 4,
              },
              {
                label: 'VISUAL DEVELOPMENT & ARTISTIC PRACTICE',
                columns: 'grid-cols-1 md:grid-cols-3',
                start: 4,
                end: 7,
              },
              {
                label: 'AI CREATIVE PROTOTYPING & DEPLOYMENT',
                columns: 'grid-cols-1',
                start: 7,
                end: 8,
              },
            ].map((section) => (
              <div key={section.label}>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2.5">
                  {section.label}
                </p>
                <div className={`grid ${section.columns} gap-4`}>
                  {SKILLS_SUMMARY.groups.slice(section.start, section.end).map((group, localIdx) => {
                    const cardNumber = String(section.start + localIdx + 1).padStart(2, '0');
                    return (
                      <div key={group.category} className="p-4 md:p-5 rounded-xl floating-card">
                        <div className="flex items-baseline justify-between gap-3 mb-1.5">
                          <h3 className="text-[17px] font-semibold tracking-tight text-[#11241C]">
                            {group.category}
                          </h3>
                          <span className="font-mono text-xs tabular-nums text-[#93512E]">{cardNumber}</span>
                        </div>
                        <p className="text-base md:text-[17px] leading-relaxed text-[#4E544F]">
                          {group.items.join(' · ')}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
