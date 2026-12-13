import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/creativeData';
import { StartupStudioSection } from './StudioAndOriginalIP';
import { StorybooksSection } from './StorybooksAndHeritage';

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
          Creative leadership across independent studio direction, illustrated storytelling, children&apos;s book
          publishing, and Generative AI visual production.
        </p>
      </div>

      {/* MY STARTUP — Featured Creative Studio · Founder & Creative Director */}
      <StartupStudioSection embedded />

      {/* Creative Experience Roles */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {EXPERIENCE_ROLES.map((item) => (
          <article key={item.index} className="p-6 rounded-2xl floating-card flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-xs font-semibold text-[#93512E] tabular-nums">{item.index}</span>
                <Briefcase className="w-4 h-4 text-[#5F7367] shrink-0" />
              </div>

              <h3 className="font-display text-2xl font-medium text-[#11241C] leading-snug">{item.role}</h3>
              <p className="mt-1 text-sm font-medium text-[#93512E]">{item.organization}</p>
              <p className="mt-0.5 text-sm text-[#5F7367]">{item.focus}</p>
            </div>

            <ul className="pt-4 border-t border-[#181B19]/10 space-y-2 text-base text-[#4E544F] leading-relaxed">
              {item.highlights.map((point) => (
                <li key={point}>· {point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* STORIES THAT BLOOM — Children's Books & Illustrated Publishing */}
      <StorybooksSection embedded />
    </div>
  </section>
);
