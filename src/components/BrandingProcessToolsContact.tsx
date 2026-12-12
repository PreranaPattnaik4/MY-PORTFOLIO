import React, { useState } from 'react';
import { Check, Copy, Instagram, Mail, Send, ArrowUpRight } from 'lucide-react';
import {
  ARTIST_PROFILE,
  BRANDING_AND_DESIGN_ITEMS,
  CREATIVE_PROCESS_STEPS,
  PORTFOLIO_NAV_LANDMARKS,
  TOOL_WORKFLOW_GROUPS,
} from '../data/creativeData';
import { CustomArtworkPlate, PetalsStudioLogo } from './ArtworkPlates';

export const BrandingProcessToolsContact: React.FC = () => {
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
      {/* SECTION 10: VISUAL IDENTITY — BRANDING & CREATIVE DESIGN */}
      <section id="branding-design" className="py-16 lg:py-24 bg-white border-t border-[#181B19]/10">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Branding &amp; Visual Design
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C] text-balance">
                VISUAL IDENTITY — Branding &amp; Creative Design
              </h2>
            </div>
            <p className="text-sm text-[#4E544F] max-w-md leading-relaxed">
              Studio branding, Indian ethnic fashion direction, original watercolor creator assets, and graphic design
              experiments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRANDING_AND_DESIGN_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl overflow-hidden floating-card flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 sm:h-48 w-full overflow-hidden bg-white flex items-center justify-center border-b border-[#181B19]/8">
                    {item.id === 'brand-petals' ? (
                      <div className="p-5 flex flex-col items-center justify-center">
                        <PetalsStudioLogo size="md" />
                        <div className="mt-3 flex items-center gap-2" aria-label="PETALS Brand Color Palette">
                          {['#FFFFFF', '#F7F7F5', '#5F7367', '#11241C', '#B46B43'].map((hex) => (
                            <span
                              key={hex}
                              className="w-4 h-4 rounded-full border border-[#181B19]/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <CustomArtworkPlate variant={item.plateVariant} title={item.title} />
                    )}
                  </div>

                  <div className="p-5 md:p-6">
                    <p className="text-xs font-medium text-[#93512E]">{item.kicker}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C] mt-0.5">{item.title}</h3>
                    <p className="text-xs font-medium text-[#5F7367] mt-0.5">{item.tagline}</p>
                    <p className="mt-2.5 text-sm leading-[1.6] text-[#4E544F] line-clamp-2">{item.description}</p>
                  </div>
                </div>

                <div className="px-5 md:px-6 pb-4 pt-3.5 border-t border-[#181B19]/8 text-xs text-[#181B19]">
                  {item.deliverables.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: MY CREATIVE PROCESS — FROM IMAGINATION TO PRODUCTION */}
      <section id="process" className="py-16 lg:py-22 bg-white border-t border-[#181B19]/10">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Production Pipeline
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C] text-balance">
                MY CREATIVE PROCESS — From Imagination to Production
              </h2>
            </div>
            <p className="text-sm text-[#4E544F] max-w-md leading-relaxed">
              A seven-stage creative workflow uniting story first principles, visual development discipline, and
              generative experimentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CREATIVE_PROCESS_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-2xl floating-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-[#93512E]">{stage.step}</span>
                    <h3 className="text-base font-semibold tracking-tight text-[#11241C]">{stage.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E544F]">{stage.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: AI CREATIVE TOOLS & PRODUCTION WORKFLOW */}
      <section id="tools" className="py-16 lg:py-22 bg-white border-t border-[#181B19]/10">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#181B19]/10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-3">
                Studio Ecosystem
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-[#11241C] text-balance">
                AI Creative Tools &amp; Production Workflow
              </h2>
            </div>
            <p className="text-sm text-[#4E544F] max-w-md leading-relaxed">
              Tools explored and integrated across image synthesis, motion studies, hand-painted refinement, and
              multimedia post-production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOL_WORKFLOW_GROUPS.map((group, idx) => (
              <div
                key={group.title}
                className="p-5 md:p-6 rounded-2xl floating-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="font-display text-2xl font-medium text-[#11241C]">{group.title}</h3>
                    <span className="font-mono text-xs tabular-nums text-[#5F7367]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E544F] leading-relaxed mb-4">{group.subtitle}</p>
                </div>

                <div className="pt-4 border-t border-[#181B19]/10 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm font-medium text-[#11241C]">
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

      {/* SECTION 13: CONTACT & EDITORIAL FOOTER */}
      <footer id="contact" className="bg-white text-[#181B19] border-t border-[#181B19]/10 pt-16 lg:pt-24 pb-10">
        <div className="max-w-[1540px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#181B19]/10">
            {/* Left Direct Channels */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#93512E] mb-4">
                  Contact &amp; Creative Collaboration
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.08] text-[#11241C] text-balance">
                  Let&apos;s Shape a Visual World Together
                </h2>
                <p className="mt-6 text-base leading-[1.75] text-[#4E544F] max-w-xl">
                  Open to collaborations across Generative AI art direction, visual development, illustrated storytelling,
                  storybook design, and AI creative production.
                </p>
              </div>

              <div className="mt-10 space-y-4">
                {/* Email */}
                <div className="p-5 rounded-xl floating-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#5F7367]">Email</p>
                    <a
                      href={`mailto:${ARTIST_PROFILE.email}`}
                      className="mt-1 inline-flex items-center gap-2 text-base font-medium text-[#11241C] hover:text-[#B46B43] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#B46B43]" />
                      <span>{ARTIST_PROFILE.email}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-white border border-[#181B19]/12 hover:bg-[#EFEFED] text-[#11241C] transition-colors cursor-pointer self-start sm:self-center whitespace-nowrap shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#5F7367]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                {/* Instagram & Studio Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={ARTIST_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl floating-card floating-card-interactive flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-[#5F7367]">Personal Artist Brand</p>
                      <p className="text-sm font-medium text-[#11241C] mt-1">petals.illustrations</p>
                    </div>
                    <Instagram className="w-4 h-4 text-[#B46B43] shrink-0" />
                  </a>

                  <a
                    href={ARTIST_PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl floating-card floating-card-interactive flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-[#5F7367]">Creative Studio</p>
                      <p className="text-sm font-medium text-[#11241C] mt-1">petalscreativestudio.com</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B46B43] shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Collaboration Inquiry Form */}
            <div className="lg:col-span-6">
              <div className="p-5 md:p-7 rounded-2xl floating-card text-[#181B19]">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#11241C]">
                  Start a Creative Inquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#4E544F]">
                  Share your project vision, illustration brief, or studio collaboration idea.
                </p>

                {submitted ? (
                  <div className="mt-8 p-6 rounded-xl bg-white border border-[#181B19]/10 space-y-4">
                    <p className="font-medium text-[#11241C]">
                      Thank you, {name}. Your creative brief is ready to send.
                    </p>
                    <p className="text-sm text-[#4E544F] leading-relaxed">
                      Launch your email app with this note pre-addressed to{' '}
                      <span className="font-medium text-[#11241C]">{ARTIST_PROFILE.email}</span>.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#11241C] hover:bg-[#1B372B] rounded-lg transition-colors"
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
                        className="px-4 py-2.5 text-xs font-medium text-[#4E544F] hover:text-[#11241C] cursor-pointer"
                      >
                        Write Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-[#4E544F] mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Maya Lin"
                          className="w-full px-4 py-2.5 text-sm rounded-lg bg-white border border-[#181B19]/12 text-[#181B19] focus:outline-none focus:border-[#B46B43]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-[#4E544F] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maya@studio.com"
                          className="w-full px-4 py-2.5 text-sm rounded-lg bg-white border border-[#181B19]/12 text-[#181B19] focus:outline-none focus:border-[#B46B43]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-medium text-[#4E544F] mb-1.5">
                        Collaboration Focus
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm rounded-lg bg-white border border-[#181B19]/12 text-[#181B19] focus:outline-none focus:border-[#B46B43]"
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
                      <label htmlFor="contact-message" className="block text-xs font-medium text-[#4E544F] mb-1.5">
                        Creative Vision &amp; Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the story, visual world, or project you are imagining..."
                        className="w-full px-4 py-3 text-sm rounded-lg bg-white border border-[#181B19]/12 text-[#181B19] focus:outline-none focus:border-[#B46B43] resize-y"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-[#93512E]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#11241C] hover:bg-[#1B372B] rounded-lg transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Prepare Inquiry</span>
                      </button>
                      <a href={mailtoHref} className="text-xs font-medium text-[#93512E] hover:underline">
                        Or open email directly →
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Editorial Footer */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#5F7367]">
            <p>
              © {new Date().getFullYear()} Prerana Kailash Pattnaik · petals.illustrations · PETALS Creative Studio
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {PORTFOLIO_NAV_LANDMARKS.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="hover:text-[#11241C] transition-colors">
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
