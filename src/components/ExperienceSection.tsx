import React from 'react';
import { Award, Briefcase, Sparkles } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/creativeData';
import { StartupStudioSection } from './StudioAndOriginalIP';

export const SheCodesHerWaysLogo: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <div className={`${className} rounded-2xl bg-white border border-[#181B19]/10 shadow-xs overflow-hidden p-1 flex items-center justify-center shrink-0`}>
    <img
      src="/src/assets/images/shecodesherways_logo.png"
      alt="SheCodesHerWays official logo"
      className="w-full h-full object-contain"
      loading="lazy"
    />
  </div>
);

export const ExperienceSection: React.FC = () => (
  <section id="experience" className="scroll-mt-20 py-12 lg:py-14 bg-white text-[#181B19] border-t border-[#181B19]/10">
    <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 lg:px-6 space-y-8">
      {/* EXPERIENCE Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#181B19]/10">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-2">
            Creative Leadership, Studio &amp; Publishing
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C]">
            EXPERIENCE
          </h2>
        </div>
        <p className="text-base md:text-[17px] text-[#4E544F] max-w-xl leading-relaxed">
          Creative leadership across independent studio direction, UX &amp; brand design, women empowerment initiatives,
          children&apos;s book publishing, and Generative AI visual production.
        </p>
      </div>

      {/* MY STARTUP — Featured Creative Studio · Founder & Creative Director */}
      <StartupStudioSection embedded />

      {/* Creative Experience Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {EXPERIENCE_ROLES.map((item) => {
          const isFullRow = item.index === '03';
          return (
            <article
              key={item.index}
              className={`p-6 sm:p-7 rounded-2xl floating-card bg-white flex flex-col justify-between gap-5 border border-[#181B19]/10 hover:border-[#93512E]/30 transition-all duration-300 ${
                isFullRow ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div className="space-y-4">
                {/* Header row with Index, Logo / Brand badge & Briefcase Icon */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#181B19]/10">
                  {item.logoType === 'shecodesherways' ? (
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <SheCodesHerWaysLogo className="w-16 h-16 sm:w-20 sm:h-20" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#93512E] tabular-nums">
                            {item.index}
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83280]">
                            SheCodesHerWays
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-semibold text-[#11241C] mt-0.5">
                          SheCodesHerWays · {item.employmentType ?? 'Part-time'}
                        </p>
                        {item.motto && (
                          <p className="text-[11px] sm:text-xs font-medium tracking-wide text-[#93512E] uppercase mt-0.5">
                            {item.motto}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#93512E] tabular-nums mr-2">
                        {item.index}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#5F7367]">
                        {item.organization}
                      </span>
                    </div>
                  )}

                  <div className="w-8 h-8 rounded-lg bg-[#F7F7F5] border border-[#181B19]/10 flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4 text-[#93512E]" />
                  </div>
                </div>

                {isFullRow ? (
                  /* Two-column layout for the full-row Card 03 (SheCodesHerWays & Sangini Udaan) */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 space-y-3.5">
                      <div>
                        <h3 className="font-display text-2xl font-medium text-[#11241C] leading-snug">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#93512E]">
                          {item.organization}
                          {item.employmentType ? ` · ${item.employmentType}` : ''}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#5F7367]">{item.focus}</p>
                      </div>

                      {/* Responsibilities */}
                      <ul className="space-y-2 text-sm sm:text-[15px] text-[#4E544F] leading-relaxed pt-1">
                        {item.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="text-[#93512E] font-bold mt-0.5">·</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      {item.skills && item.skills.length > 0 && (
                        <div className="pt-2">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7367] mb-2">
                            Skills &amp; Capabilities
                          </p>
                          <div className="flex flex-wrap gap-1.5" aria-label="Skills">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 text-xs font-medium text-[#11241C]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Google for Startups Milestone Highlight */}
                      {item.milestone && (
                        <div className="pt-3 border-t border-[#181B19]/10">
                          <div className="p-4 rounded-xl bg-gradient-to-br from-[#FAF8F4] to-[#F5F1EA] border border-[#93512E]/25 space-y-2 shadow-xs">
                            <div className="flex items-center gap-1.5 text-xs">
                              <Award className="w-4 h-4 text-[#93512E]" />
                              <span className="font-semibold uppercase tracking-[0.12em] text-[#93512E]">
                                {item.milestone.badge}
                              </span>
                            </div>
                            <h4 className="font-display text-lg font-semibold text-[#11241C]">
                              {item.milestone.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#4E544F] leading-relaxed">
                              {item.milestone.description}
                            </p>
                            <p className="text-xs font-semibold text-[#B83280] italic">
                              {item.milestone.highlightNote}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right column: Women Empowerment Program: Sangini Udaan : EmpowerFly */}
                    {item.initiative && (
                      <div className="lg:col-span-7 p-5 sm:p-6 rounded-xl bg-gradient-to-br from-[#FAF8F4] via-[#FFFDF9] to-[#FDF5F0] border border-[#93512E]/25 space-y-3.5 shadow-xs">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                          <span className="font-semibold uppercase tracking-[0.12em] text-[#93512E] flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#B83280]" />
                            {item.initiative.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#B83280]/10 border border-[#B83280]/20 text-[#B83280] font-semibold text-[11px]">
                            {item.initiative.cohortStatus}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-display text-2xl font-medium text-[#11241C]">
                            {item.initiative.title}
                          </h4>
                          <p className="font-display italic text-sm sm:text-base text-[#93512E] mt-0.5">
                            {item.initiative.tagline}
                          </p>
                        </div>

                        <p className="text-sm text-[#4E544F] leading-relaxed">
                          {item.initiative.description}
                        </p>

                        <div className="pt-3 border-t border-[#93512E]/15">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5F7367] mb-2">
                            Key Program Pillars
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#11241C]">
                            {item.initiative.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-2 leading-relaxed">
                                <span className="text-[#B83280] font-bold">✓</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Standard card for Cards 01 & 02 */
                  <>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#11241C] leading-snug">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#93512E]">
                        {item.organization}
                        {item.employmentType ? ` · ${item.employmentType}` : ''}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#5F7367]">{item.focus}</p>
                    </div>

                    <ul className="space-y-2 text-sm sm:text-[15px] text-[#4E544F] leading-relaxed">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="text-[#93512E] font-bold mt-0.5">·</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.skills && item.skills.length > 0 && (
                      <div className="pt-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7367] mb-2">
                          Skills
                        </p>
                        <div className="flex flex-wrap gap-1.5" aria-label="Skills">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#181B19]/10 text-xs font-medium text-[#11241C]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
