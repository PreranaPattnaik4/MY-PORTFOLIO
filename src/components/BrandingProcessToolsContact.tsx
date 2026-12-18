import React, { useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  Send,
  ArrowUpRight,
  GraduationCap,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ACHIEVEMENTS_AND_RECOGNITION,
  ARTIST_PROFILE,
  ARTISTIC_JOURNEY_HIGHLIGHTS,
  CREATIVE_PROCESS_STEPS,
  EDUCATION_CREDENTIALS,
  PORTFOLIO_NAV_LANDMARKS,
  TOOL_WORKFLOW_GROUPS,
} from '../data/creativeData';
import { EditorialImage } from './ArtworkPlates';

export const ProcessAndToolsSections: React.FC = () => {
  const [isProcessExpanded, setIsProcessExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* SECTION 5: MY CREATIVE PROCESS — FROM IMAGINATION TO PRODUCTION */}
      <section id="process" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          {/* Entire Clickable Header Banner Card */}
          <div
            role="button"
            tabIndex={0}
            aria-expanded={isProcessExpanded}
            aria-controls="process-pipeline-content"
            onClick={() => setIsProcessExpanded((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsProcessExpanded((prev) => !prev);
              }
            }}
            className="group rounded-2xl p-5 sm:p-7 bg-[#FAF8F4] hover:bg-[#F5F2EB] border border-[#181B19]/12 hover:border-[#93512E]/40 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93512E]"
            aria-label={
              isProcessExpanded
                ? 'Collapse Creative Process Production Pipeline'
                : 'Expand Creative Process Production Pipeline'
            }
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#93512E]">
                    Production Pipeline
                  </span>
                  <span aria-hidden="true" className="text-[#5F7367]">·</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-[#181B19]/10 text-[11px] font-medium text-[#11241C]">
                    8 Sequential Stages
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-medium text-[#11241C] group-hover:text-[#93512E] transition-colors text-balance">
                  MY CREATIVE PROCESS — From Imagination to Production
                </h2>
                <p className="text-base md:text-[17px] text-[#4E544F] leading-relaxed">
                  An eight-stage creative workflow uniting story first principles, visual development discipline, and
                  generative experimentation.
                </p>

                {/* Collapsed stage preview teaser tags */}
                <div className="flex flex-wrap gap-1.5 pt-1 text-xs text-[#5F7367]">
                  {CREATIVE_PROCESS_STEPS.map((stage) => (
                    <span
                      key={stage.step}
                      className="px-2.5 py-1 rounded-md bg-white/85 border border-[#181B19]/8 text-[#11241C] font-medium text-[11px] sm:text-xs"
                    >
                      <strong className="text-[#93512E] font-mono mr-1">{stage.step}</strong>
                      {stage.title}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expand / Collapse Action Badge */}
              <div className="shrink-0 flex items-center lg:self-center">
                <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#11241C] group-hover:bg-[#93512E] text-[#FAF8F4] text-sm font-medium transition-colors shadow-xs">
                  <span>{isProcessExpanded ? 'Collapse Process' : 'Expand Process (8 Stages)'}</span>
                  {isProcessExpanded ? (
                    <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Grid of 8 Production Stages */}
          <AnimatePresence initial={false}>
            {isProcessExpanded && (
              <motion.div
                id="process-pipeline-content"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {CREATIVE_PROCESS_STEPS.map((stage) => (
                      <div
                        key={stage.step}
                        className="p-5 rounded-2xl floating-card bg-white border border-[#181B19]/10 hover:border-[#93512E]/30 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs tabular-nums text-[#93512E] font-semibold">{stage.step}</span>
                            <h3 className="text-[17px] font-semibold tracking-tight text-[#11241C]">{stage.title}</h3>
                          </div>
                          <p className="mt-2 text-base leading-relaxed text-[#4E544F]">{stage.summary}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Collapse Helper */}
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setIsProcessExpanded(false)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F7F7F5] hover:bg-[#E3EAE3] text-[#11241C] text-xs font-medium border border-[#181B19]/10 transition-colors cursor-pointer"
                    >
                      <span>Collapse Process Pipeline</span>
                      <ChevronUp className="w-3.5 h-3.5 text-[#93512E]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    {/* SECTION 6: AI CREATIVE TOOLS & PRODUCTION WORKFLOW */}
    <section id="tools" className="py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#181B19]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
              Studio Ecosystem
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
              AI Creative Tools &amp; Production Workflow
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
            Tools explored and integrated across image synthesis, motion studies, hand-painted refinement, and
            multimedia post-production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {TOOL_WORKFLOW_GROUPS.map((group, idx) => (
            <div
              key={group.title}
              className="p-5 rounded-2xl floating-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="font-display text-2xl font-medium text-[#11241C]">{group.title}</h3>
                  <span className="font-mono text-xs tabular-nums text-[#5F7367]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-base text-[#4E544F] leading-relaxed mb-4">{group.subtitle}</p>
              </div>

              <div className="pt-4 border-t border-[#181B19]/10 grid grid-cols-2 gap-x-3 gap-y-2 text-base font-medium text-[#11241C]">
                {group.tools.map((tool) => (
                  <span key={tool} className="truncate">
                    · {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
  );
};

export const EducationArtisticContactSections: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Generative AI Visual Development');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please include your name, email address, and collaboration message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${ARTIST_PROFILE.email}?subject=${encodeURIComponent(
    `${topic} — from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message || 'Hello Prerana, I would love to collaborate on a creative project.')}`;

  return (
    <>
      {/* EDUCATION & SPECIALIZATION */}
      <section id="education" className="scroll-mt-20 py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
                Academic &amp; Specialized Credentials
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
                Education &amp; Certifications
              </h2>
            </div>
            <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
              Academic foundations in computer applications and mathematics paired with specialized Generative AI and
              creative problem-solving credentials.
            </p>
          </div>

          {/* Unified Education Card */}
          <article className="p-5 md:p-6 rounded-2xl floating-card mb-5">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#181B19]/8">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#93512E] shrink-0" />
                <h3 className="font-display text-2xl font-medium text-[#11241C]">Education</h3>
              </div>
              <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#5F7367]">
                Academic Degrees
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {EDUCATION_CREDENTIALS.filter((cred) => cred.type === 'degree').map((cred, idx) => (
                <div
                  key={cred.id}
                  className={idx > 0 ? 'pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#181B19]/8 md:pl-8' : ''}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#93512E]">
                      {cred.category}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#5F7367]">{cred.index}</span>
                  </div>
                  <p className="text-[17px] md:text-lg font-medium text-[#11241C] tabular-nums leading-snug">
                    {cred.title} – {cred.meta}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Unified Specializations & Certifications Card */}
          <article className="p-5 md:p-6 rounded-2xl floating-card">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#181B19]/8">
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#93512E] shrink-0" />
                <h3 className="font-display text-2xl font-medium text-[#11241C]">
                  Specializations &amp; Certifications
                </h3>
              </div>
              <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#5F7367]">
                Generative AI &amp; Creative Thinking
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EDUCATION_CREDENTIALS.filter((cred) => cred.type === 'certification').map((cred, idx) => (
                <div
                  key={cred.id}
                  className={`flex flex-col justify-between gap-2.5 ${
                    idx > 0 ? 'pt-4 sm:pt-0 border-t sm:border-t-0 lg:border-l border-[#181B19]/8 lg:pl-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#93512E]">
                        {cred.category}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#5F7367]">{cred.index}</span>
                    </div>
                    <h4 className="font-display text-xl font-medium text-[#11241C] leading-snug">{cred.title}</h4>
                  </div>

                  <p className="text-base font-medium text-[#4E544F] leading-relaxed">{cred.meta}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* ACHIEVEMENTS & RECOGNITION */}
      <section id="achievements" className="scroll-mt-20 py-12 lg:py-14 bg-white border-t border-[#181B19]/10">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
                Learning Milestones &amp; Startup Programs
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium text-[#11241C] text-balance">
                Achievements &amp; Recognition
              </h2>
            </div>
            <p className="text-base md:text-[17px] text-[#4E544F] max-w-lg leading-relaxed">
              Reflecting an ongoing commitment to continuous learning, AI innovation, startup building, and
              future-ready creative and technical growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {ACHIEVEMENTS_AND_RECOGNITION.map((achievement) => (
              <article
                key={achievement.id}
                className="p-6 md:p-7 rounded-2xl floating-card floating-card-interactive flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Card Top Metadata & Recognition Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#93512E]">
                      Achievement {achievement.index}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 text-xs font-medium text-[#11241C]">
                      {achievement.badge}
                    </span>
                  </div>

                  {/* Title, Organization & Program Dates */}
                  <div>
                    <h3 className="font-display text-2xl md:text-[28px] font-medium text-[#11241C] leading-snug">
                      {achievement.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#5F7367]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#93512E]">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{achievement.organization}</span>
                      </span>
                      {achievement.programType && (
                        <span className="text-[#4E544F]">· {achievement.programType}</span>
                      )}
                      {achievement.duration && (
                        <span className="inline-flex items-center gap-1.5 text-[#4E544F]">
                          <Calendar className="w-3.5 h-3.5 text-[#5F7367] shrink-0" />
                          <span>{achievement.duration}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2.5 text-base leading-[1.68] text-[#4E544F]">
                    {achievement.descriptions.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Key Learning / Focus Areas */}
                  <div className="pt-4 border-t border-[#181B19]/10">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#93512E] mb-2.5">
                      {achievement.areasHeading}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-sm sm:text-base text-[#181B19]">
                      {achievement.areas.map((area) => (
                        <li key={area} className="leading-relaxed">
                          · {area}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Professional Relevance */}
                  {achievement.relevanceItems && achievement.relevanceItems.length > 0 && (
                    <div className="pt-4 border-t border-[#181B19]/10">
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#93512E] mb-2.5">
                        {achievement.relevanceHeading ?? 'Professional Relevance'}
                      </p>
                      <ul className="space-y-1.5 text-sm sm:text-base text-[#4E544F]">
                        {achievement.relevanceItems.map((item) => (
                          <li key={item} className="leading-relaxed">
                            · {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Key Takeaway */}
                  {achievement.keyTakeaway && (
                    <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#181B19]/10">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#93512E] mb-1">
                        Key Takeaway
                      </p>
                      <p className="text-sm sm:text-base text-[#181B19] leading-relaxed">
                        {achievement.keyTakeaway}
                      </p>
                    </div>
                  )}
                </div>

                {/* Supporting Footer */}
                <div className="pt-4 border-t border-[#181B19]/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#11241C]">
                    <BadgeCheck className="w-4 h-4 text-[#93512E] shrink-0" />
                    <span>{achievement.recognition}</span>
                  </span>
                  <span className="text-[#5F7367]">{achievement.organization}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MY ARTISTIC JOURNEY — petals.illustrations */}
      <section id="artistic-journey" className="py-20 lg:py-28 bg-white border-t border-[#181B19]/10">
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
              <div className="text-base md:text-[17px] text-[#4E544F] lg:text-right space-y-1">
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
                <p className="mt-2 text-base md:text-[17px] text-[#4E544F] leading-relaxed">{ARTISTIC_JOURNEY_HIGHLIGHTS[0].note}</p>
              </figcaption>
            </figure>

            {/* Right Column: Artistic Evolution Story + Secondary Visual Plates */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="p-8 rounded-2xl bg-[#F7F7F5] border border-[#181B19]/10 space-y-4">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">
                  From Sketchbook Watercolors to Generative Worlds
                </h3>
                <p className="text-base md:text-[17px] leading-[1.75] text-[#4E544F]">
                  Before creative studios or AI tools, my path began quietly as a self-taught artist—exploring
                  botanical petals, delicate linework, and expressive color washes on paper. Under{' '}
                  <strong className="font-semibold text-[#11241C]">petals.illustrations</strong>, I share personal
                  artwork, floral and botanical paintings, watercolor-inspired studies, and experiments that keep my
                  creative voice grounded and deeply personal.
                </p>
                <p className="text-base md:text-[17px] leading-[1.75] text-[#4E544F]">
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
                      <p className="text-xs font-medium text-[#93512E]">{item.medium}</p>
                      <h4 className="font-display text-xl font-medium text-[#11241C] mt-1">{item.title}</h4>
                      <p className="mt-1.5 text-base text-[#4E544F] leading-relaxed">{item.note}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CONTACT & EDITORIAL FOOTER */}
      <footer id="contact" className="bg-[#0B1410] text-[#EAE6DF] border-t border-[#FAF8F4]/10 pt-12 lg:pt-14 pb-8">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#FAF8F4]/10">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D99B72] mb-2">
                  Contact &amp; Creative Collaboration
                </p>
                <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.08] text-[#FAF8F4] text-balance">
                  Let&apos;s Shape a Visual World Together
                </h2>
                <p className="mt-4 text-[17px] leading-[1.68] text-[#C2C9C3] max-w-xl">
                  Open to collaborations across Generative AI art direction, visual development, illustrated storytelling,
                  storybook design, and AI creative production.
                </p>
              </div>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="p-5 rounded-xl floating-card-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#95A69B]">Email</p>
                    <a
                      href={`mailto:${ARTIST_PROFILE.email}`}
                      className="mt-1 inline-flex items-center gap-2 text-base font-medium text-[#FAF8F4] hover:text-[#D9C3A3] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#D99B72]" />
                      <span>{ARTIST_PROFILE.email}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#0B1410] border border-[#FAF8F4]/15 hover:bg-[#1B2D24] text-[#FAF8F4] transition-colors cursor-pointer self-start sm:self-center whitespace-nowrap shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#D9C3A3]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={ARTIST_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl floating-card-dark floating-card-dark-interactive flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#95A69B]">LinkedIn</p>
                    <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-[#FAF8F4]">
                      <Linkedin className="w-4 h-4 text-[#D99B72] shrink-0" />
                      <span>linkedin.com/in/prerana-pattnaik</span>
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D99B72] shrink-0" />
                </a>

                {/* Instagram & Studio Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={ARTIST_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl floating-card-dark floating-card-dark-interactive flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-[#95A69B]">Personal Artist Brand</p>
                      <p className="text-base font-medium text-[#FAF8F4] mt-1">petals.illustrations</p>
                    </div>
                    <Instagram className="w-4 h-4 text-[#D99B72] shrink-0" />
                  </a>

                  <a
                    href={ARTIST_PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl floating-card-dark floating-card-dark-interactive flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-[#95A69B]">Creative Studio</p>
                      <p className="text-base font-medium text-[#FAF8F4] mt-1">petalscreativestudio.com</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#D99B72] shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Collaboration Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-5 md:p-6 rounded-2xl floating-card-dark text-[#EAE6DF]">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F4]">
                  Start a Creative Inquiry
                </h3>
                <p className="mt-1.5 text-base md:text-[17px] text-[#C2C9C3]">
                  Share your project vision, illustration brief, or studio collaboration idea.
                </p>

                {submitted ? (
                  <div className="mt-8 p-6 rounded-xl bg-[#0B1410] border border-[#FAF8F4]/10 space-y-4">
                    <p className="text-base md:text-[17px] font-medium text-[#FAF8F4]">
                      Thank you, {name}. Your creative brief is ready to send.
                    </p>
                    <p className="text-base text-[#C2C9C3] leading-relaxed">
                      Launch your email app with this note pre-addressed to{' '}
                      <span className="font-medium text-[#FAF8F4]">{ARTIST_PROFILE.email}</span>.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#0B1410] bg-[#FAF8F4] hover:bg-[#D9C3A3] rounded-lg transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="px-4 py-2.5 text-xs font-medium text-[#C2C9C3] hover:text-[#FAF8F4] cursor-pointer"
                      >
                        Write Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-[#C2C9C3] mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Maya Lin"
                          className="w-full px-4 py-2.5 text-base rounded-lg bg-[#0B1410] border border-[#FAF8F4]/15 text-[#FAF8F4] placeholder:text-[#7F8F84] focus:outline-none focus:border-[#D99B72]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-[#C2C9C3] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maya@studio.com"
                          className="w-full px-4 py-2.5 text-base rounded-lg bg-[#0B1410] border border-[#FAF8F4]/15 text-[#FAF8F4] placeholder:text-[#7F8F84] focus:outline-none focus:border-[#D99B72]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-sm font-medium text-[#C2C9C3] mb-1.5">
                        Collaboration Focus
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-2.5 text-base rounded-lg bg-[#0B1410] border border-[#FAF8F4]/15 text-[#FAF8F4] focus:outline-none focus:border-[#D99B72]"
                      >
                        <option value="Generative AI Visual Development">Generative AI Visual Development</option>
                        <option value="Children's Book Illustration & Publishing">
                          Children&apos;s Book Illustration &amp; Publishing
                        </option>
                        <option value="AI Video & Cinematic Production">AI Video &amp; Cinematic Production</option>
                        <option value="PETALS Creative Studio Collaboration">PETALS Creative Studio Collaboration</option>
                        <option value="Brand Identity & Visual Design">Brand Identity &amp; Visual Design</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-[#C2C9C3] mb-1.5">
                        Creative Vision &amp; Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the story, visual world, or project you are imagining..."
                        className="w-full px-4 py-3 text-base rounded-lg bg-[#0B1410] border border-[#FAF8F4]/15 text-[#FAF8F4] placeholder:text-[#7F8F84] focus:outline-none focus:border-[#D99B72] resize-y"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-[#D99B72]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#0B1410] bg-[#FAF8F4] hover:bg-[#D9C3A3] rounded-lg transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Prepare Inquiry</span>
                      </button>
                      <a href={mailtoHref} className="text-xs font-medium text-[#D99B72] hover:underline">
                        Or open email directly →
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Editorial Footer */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#95A69B]">
            <p>
              © {new Date().getFullYear()} Prerana Kailash Pattnaik · petals.illustrations · PETALS Creative Studio
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-[#EAE6DF]">
              {PORTFOLIO_NAV_LANDMARKS.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="hover:text-[#D9C3A3] transition-colors">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
