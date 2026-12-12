import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight, Instagram } from 'lucide-react';
import {
  ARTIST_PROFILE,
  ARTISTIC_JOURNEY_HIGHLIGHTS,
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
        className="relative min-h-screen pt-24 pb-12 lg:pt-28 lg:pb-16 flex flex-col justify-between bg-white overflow-hidden"
      >
        <div className="relative max-w-[1320px] w-full mx-auto px-6 lg:px-10 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Typographic Identity */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4"
            >
              <div>
                <p className="text-xs md:text-[13px] font-medium text-[#5F7367] mb-5">
                  {ARTIST_PROFILE.roles.join(' · ')}
                </p>

                <h1 className="font-display text-[clamp(2.7rem,5.2vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#11241C] text-balance max-w-2xl">
                  {ARTIST_PROFILE.fullName}
                </h1>

                <p className="mt-4 font-display italic text-2xl md:text-3xl text-[#93512E]">
                  Generative AI Creative Production &amp; Visual Development
                </p>

                <blockquote className="mt-7 text-base md:text-[18px] leading-[1.7] text-[#4E544F] max-w-[60ch]">
                  &ldquo;{ARTIST_PROFILE.philosophy}&rdquo;
                </blockquote>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5F7367]">
                  <span>
                    Personal Artist Brand:{' '}
                    <a
                      href={ARTIST_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#11241C] hover:text-[#B46B43] underline underline-offset-4"
                    >
                      petals.illustrations
                    </a>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Creative Studio:{' '}
                    <a href="#creative-projects" className="font-medium text-[#11241C] hover:text-[#B46B43] underline underline-offset-4">
                      PETALS Creative Studio
                    </a>
                  </span>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#181B19]/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#11241C] hover:bg-[#1B372B] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B46B43]"
                >
                  <span>Explore Creative Worlds</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#11241C] bg-[#F7F7F5] hover:bg-[#E7E0D3] border border-[#181B19]/12 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B46B43]"
                >
                  <span>Collaborate</span>
                  <ArrowRight className="w-4 h-4 text-[#B46B43]" />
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
                className="relative w-full h-[460px] md:h-[540px] lg:h-full lg:min-h-[560px] rounded-2xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10"
              >
                <EditorialImage
                  src={ARTIST_PROFILE.heroPortrait}
                  alt="Portrait of Prerana Kailash Pattnaik in her botanical art studio"
                  fallbackTitle={ARTIST_PROFILE.fullName}
                  plateVariant="botanical"
                  className="w-full h-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#11241C]/80 via-[#11241C]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between text-[#FAF8F4]">
                  <div>
                    <p className="font-display text-xl font-medium">Prerana Kailash Pattnaik</p>
                    <p className="text-xs text-[#D9C3A3] mt-0.5">Illustrator · AI Visual Development Artist</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Full 9-Section Portfolio Directory Bar below the Hero Split */}
        <nav
          aria-label="Portfolio Sections Directory"
          className="relative max-w-[1320px] w-full mx-auto px-6 lg:px-10 mt-10 pt-5 border-t border-[#181B19]/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs text-[#5F7367]">
            {PORTFOLIO_NAV_LANDMARKS.map((landmark) => (
              <a
                key={landmark.id}
                href={`#${landmark.id}`}
                className="hover:text-[#B46B43] transition-colors font-medium whitespace-nowrap"
              >
                {landmark.label}
              </a>
            ))}
          </div>
        </nav>
      </section>

      {/* SECTION 2: ABOUT — ARTIST & CREATIVE DIRECTOR POSITIONING */}
      <section id="about" className="py-20 lg:py-24 bg-white border-y border-[#181B19]/10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
              About &amp; Positioning
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.08] text-[#11241C] text-balance">
              Artist Sensibility Meets Generative Visual Direction
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-[1.75] text-[#4E544F]">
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

            <div className="pt-6 border-t border-[#181B19]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-medium text-[#11241C]">Visual Development</p>
                <p className="mt-1 text-xs text-[#5F7367] leading-relaxed">
                  Fantasy universes, environment keys, color scripts &amp; watercolor-gouache hybrids.
                </p>
              </div>
              <div>
                <p className="font-medium text-[#11241C]">Character &amp; Storybook IP</p>
                <p className="mt-1 text-xs text-[#5F7367] leading-relaxed">
                  Consistent character sheets, children&apos;s picture books &amp; heritage storytelling.
                </p>
              </div>
              <div>
                <p className="font-medium text-[#11241C]">AI Cinema &amp; Branding</p>
                <p className="mt-1 text-xs text-[#5F7367] leading-relaxed">
                  Storyboards, moving-image studies, studio identities &amp; creative campaigns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2B: CREATIVE EXPERTISE */}
      <section id="creative-expertise" className="py-20 lg:py-24 bg-white border-b border-[#181B19]/10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Core Creative Practice
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.08] text-[#11241C] text-balance">
                Creative Expertise
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10">
              <p className="font-display text-2xl md:text-[26px] font-semibold leading-snug text-[#11241C]">
                My approach: Artistry <span className="text-[#93512E]">×</span> Technology{' '}
                <span className="text-[#93512E]">×</span> Imagination.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base md:text-[17px] leading-[1.75] text-[#4E544F]">
            <p className="text-[#181B19]">
              I bring together artistic foundations, Generative AI technologies and visual storytelling to transform
              creative ideas into compelling visual experiences.
            </p>
            <p>
              From AI-powered image creation and character development to animation, cinematic video production and
              digital illustration, my practice combines creative experimentation with evolving technologies.
            </p>

            <div className="pt-6 border-t border-[#181B19]/10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-xs font-medium text-[#11241C]">
              <div className="py-2 border-l-2 border-[#B46B43]/50 pl-3">AI-Powered Image Creation</div>
              <div className="py-2 border-l-2 border-[#B46B43]/50 pl-3">Character Development</div>
              <div className="py-2 border-l-2 border-[#B46B43]/50 pl-3">Animation</div>
              <div className="py-2 border-l-2 border-[#B46B43]/50 pl-3">Cinematic Video Production</div>
              <div className="py-2 border-l-2 border-[#B46B43]/50 pl-3">Digital Illustration</div>
            </div>
          </div>
        </div>

        {/* Skills Summary Block */}
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 mt-14 pt-12 border-t border-[#181B19]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
                Multidisciplinary Capabilities
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-medium text-[#11241C]">
                {SKILLS_SUMMARY.heading}
              </h3>
            </div>
            <p className="lg:col-span-7 text-base md:text-[17px] leading-[1.7] text-[#181B19] font-medium">
              {SKILLS_SUMMARY.lead}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILLS_SUMMARY.groups.map((group, idx) => (
              <div
                key={group.category}
                className={`p-6 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10 ${
                  idx === SKILLS_SUMMARY.groups.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <h4 className="text-sm font-semibold tracking-tight text-[#11241C]">{group.category}</h4>
                  <span className="font-mono text-[11px] tabular-nums text-[#93512E]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#4E544F]">{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: MY ARTISTIC JOURNEY — petals.illustrations */}
      <section id="artistic-journey" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14 pb-8 border-b border-[#181B19]/10">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Personal Artist Brand · petals.illustrations
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.08] text-[#11241C] text-balance">
                MY ARTISTIC JOURNEY — Every Creation Holds a Piece of Me
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-5">
              <div className="text-sm text-[#4E544F] lg:text-right space-y-1">
                {ARTIST_PROFILE.instagramBio.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 text-xs font-medium text-[#FAF8F4] bg-[#11241C] hover:bg-[#B46B43] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @petals.illustrations</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Large Signature Personal Sketchbook Plate */}
            <figure className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden bg-white border-b border-[#181B19]/10">
                <EditorialImage
                  src={ARTISTIC_JOURNEY_HIGHLIGHTS[0].imageUrl}
                  alt="Hand-drawn character sketch with watercolor palette and Prerana Kailash Pattnaik editorial signature card"
                  fallbackTitle="petals.illustrations Sketchbook & Watercolor Art"
                  plateVariant="botanical"
                  className="w-full h-full object-contain bg-white"
                />
              </div>
              <figcaption className="p-6">
                <p className="text-xs text-[#93512E] font-medium">{ARTISTIC_JOURNEY_HIGHLIGHTS[0].medium}</p>
                <h3 className="font-display text-2xl font-medium text-[#11241C] mt-1">
                  {ARTISTIC_JOURNEY_HIGHLIGHTS[0].title}
                </h3>
                <p className="mt-2 text-sm text-[#4E544F] leading-relaxed">{ARTISTIC_JOURNEY_HIGHLIGHTS[0].note}</p>
              </figcaption>
            </figure>

            {/* Right Column: Artistic Evolution Story + Secondary Visual Plates */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="p-8 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-4">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">
                  From Sketchbook Watercolors to Generative Worlds
                </h3>
                <p className="text-sm md:text-[15px] leading-[1.75] text-[#4E544F]">
                  Before creative studios or AI tools, my path began quietly as a self-taught artist—exploring
                  botanical petals, delicate linework, and expressive color washes on paper. Under{' '}
                  <strong className="font-semibold text-[#11241C]">petals.illustrations</strong>, I share personal
                  artwork, floral and botanical paintings, watercolor-inspired studies, and experiments that keep my
                  creative voice grounded and deeply personal.
                </p>
                <p className="text-sm md:text-[15px] leading-[1.75] text-[#4E544F]">
                  While <strong className="font-semibold text-[#11241C]">PETALS Creative Studio</strong> serves as my
                  creative production and storytelling venture, <strong className="font-semibold text-[#11241C]">petals.illustrations</strong>{' '}
                  remains the living sketchbook—honest, intimate, and driven by pure artistic wonder.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
                {ARTISTIC_JOURNEY_HIGHLIGHTS.slice(1).map((item) => (
                  <figure
                    key={item.title}
                    className="rounded-2xl overflow-hidden bg-[#F7F7F5] border border-[#181B19]/10 flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#11241C]">
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        fallbackTitle={item.title}
                        plateVariant={item.plateVariant}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-5">
                      <p className="text-[11px] font-medium text-[#93512E]">{item.medium}</p>
                      <h4 className="font-display text-xl font-medium text-[#11241C] mt-1">{item.title}</h4>
                      <p className="mt-1.5 text-xs text-[#4E544F] leading-relaxed">{item.note}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
