import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, FileText, MessageCircle } from 'lucide-react';
import { AntigravityStage } from './components/AntigravityStage';
import { PortraitFrame } from './components/PortraitFrame';
import {
  ResumeDocumentContent,
  ResumePreviewModal,
} from './components/PrintableResume';
import { SuitWalkerCharacter } from './components/SuitWalkerCharacter';
import { WhatsAppShareHub } from './components/WhatsAppShareHub';
import {
  CAPABILITIES,
  CapabilityItem,
  EDUCATION,
  EXPERIENCE,
  HIRING_PILLARS,
  INTERESTS,
  PROFILE,
  PROOF_METRICS,
  SkillCategory,
  STRENGTHS,
} from './data/resumeData';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'content', label: 'Content Creation' },
  { id: 'video', label: 'Video & Editing' },
  { id: 'growth', label: 'Community & Ads' },
  { id: 'web', label: 'Web & Apps' },
];

const MARQUEE_PHRASES = [
  'social media content creation',
  '12,000+ organic youtube subscribers',
  'reels & shorts video editing',
  'scripting & youtube seo',
  'ai content systems',
  'whatsapp audience follow-up',
  'meta & google ads support',
  'vibe-coded websites & apps',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [selectedCapabilityId, setSelectedCapabilityId] = useState<string>(
    CAPABILITIES[0].id
  );
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const visibleCapabilities =
    activeFilter === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.category === activeFilter);

  const selectedCapability =
    CAPABILITIES.find((item) => item.id === selectedCapabilityId) ??
    CAPABILITIES[0];

  const hireWhatsAppHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${PROFILE.fullName}, I checked your interactive 3D digital portfolio and would like to discuss a Social Media Content Creator opportunity.`
  )}`;

  const handleSelectCapability = (item: CapabilityItem) => {
    setSelectedCapabilityId(item.id);
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06080D] text-[#F1F5F9] no-print">
        {/* Hairline Scroll Reading Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#3B82F6] origin-left z-50 pointer-events-none"
          aria-hidden="true"
        />

        {/* Cheerful Small Suited Character Walking Happily Around All Four Screen Borders */}
        <SuitWalkerCharacter />

        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-40 h-14 bg-[#06080D]/95 border-b border-slate-800/80">
          <div className="max-w-[1200px] h-full mx-auto px-6 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              {PROFILE.fullName}
            </a>

            {/* Zone 2: 4 Clean Single-Line Nav Links */}
            <nav
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
              aria-label="Primary navigation"
            >
              <a
                href="#stage"
                className="hover:text-white hover:underline underline-offset-8 decoration-slate-600 transition-colors whitespace-nowrap shrink-0"
              >
                3D Stage
              </a>
              <a
                href="#capabilities"
                className="hover:text-white hover:underline underline-offset-8 decoration-slate-600 transition-colors whitespace-nowrap shrink-0"
              >
                Capabilities
              </a>
              <a
                href="#experience"
                className="hover:text-white hover:underline underline-offset-8 decoration-slate-600 transition-colors whitespace-nowrap shrink-0"
              >
                Experience
              </a>
              <a
                href="#resume"
                className="hover:text-white hover:underline underline-offset-8 decoration-slate-600 transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="shrink-0">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                href={hireWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Hire on WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </header>

        <main id="top">
          {/* Split-Screen Hero + Interactive 3D Antigravity Stage */}
          <section id="stage" className="pt-6 pb-8 lg:pt-8 lg:pb-10">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Left Column: Editorial Identity, Portrait & Primary CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-5 flex flex-col justify-between gap-5 py-1"
                >
                  <div>
                    {/* Real Studio Portrait + Quiet Unboxed Metadata */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.04, ease: EASE_OUT_EXPO }}
                      className="flex items-center gap-3.5"
                    >
                      <PortraitFrame sizeClass="w-15 h-15" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {PROFILE.fullName}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {PROFILE.location}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Social Content Creator · 12K+ YouTube · Reels &amp; Growth
                        </p>
                      </div>
                    </motion.div>

                    {/* Refined Display Headline — Content Creation First */}
                    <motion.h1
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
                      className="mt-5 font-display font-semibold tracking-tight text-white text-[clamp(2rem,3.3vw,3.05rem)] leading-[1.08]"
                    >
                      High-retention social content that builds real audiences.
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }}
                      className="mt-3.5 text-[14.5px] leading-relaxed text-slate-300 max-w-xl"
                    >
                      Social Media Content Creator &amp; Channel Manager with{' '}
                      <span className="text-white font-medium tabular-nums">2+ years</span>{' '}
                      turning ideas into scroll-stopping educational videos, Reels, Shorts, and brand promotions—proven by growing a YouTube channel to{' '}
                      <span className="text-white font-medium tabular-nums">12,000+</span>{' '}
                      organic subscribers, supported by AI creative workflows, WhatsApp follow-up, Meta &amp; Google Ads, and Vibe-Coded web assets.
                    </motion.p>

                    {/* Primary + Secondary Hero Actions */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
                      className="mt-5 flex flex-wrap items-center gap-2.5"
                    >
                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        href={hireWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Message on WhatsApp</span>
                      </motion.a>

                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        type="button"
                        onClick={() => setResumeModalOpen(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#0E121B] hover:bg-[#161D2C] border border-slate-800 text-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                      >
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>Open Executive CV</span>
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Quiet Recruiter Quick-Facts Divider */}
                  <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-500">Direct Phone / WhatsApp</p>
                      <a
                        href={`tel:+91${PROFILE.phoneRaw}`}
                        className="mt-1 inline-block font-mono text-slate-200 hover:text-[#60A5FA] transition-colors tabular-nums"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                    </div>
                    <div>
                      <p className="text-slate-500">Direct Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-1 inline-block font-mono text-slate-200 hover:text-[#60A5FA] transition-colors truncate max-w-full"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Right Column: Interactive 3D Antigravity Chamber */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-7 flex"
                >
                  <AntigravityStage
                    selectedId={selectedCapabilityId}
                    onSelectCapability={handleSelectCapability}
                  />
                </motion.div>
              </div>

              {/* Full-Width 4-Column Proof Strip directly below Hero Split */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PROOF_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={{ y: -2 }}
                    className="rounded-xl border border-slate-800/90 hover:border-slate-700 bg-[#0B0F19] p-4 transition-colors"
                  >
                    <p className="font-mono text-xl font-semibold text-white tabular-nums tracking-tight">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-200">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                      {metric.context}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Subtle Editorial Marquee Divider */}
          <div
            className="border-y border-slate-800/70 bg-[#090D16] py-2.5 overflow-hidden select-none"
            aria-hidden="true"
          >
            <div className="flex w-max animate-marquee gap-7 text-xs font-medium tracking-wide text-slate-400">
              {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
                <span
                  key={`${phrase}-${idx}`}
                  className="flex items-center gap-7 whitespace-nowrap"
                >
                  <span>{phrase}</span>
                  <span className="text-slate-600">·</span>
                </span>
              ))}
            </div>
          </div>

          {/* Core Capabilities & Interactive Skill Matrix */}
          <section
            id="capabilities"
            className="py-10 lg:py-12"
            aria-labelledby="capabilities-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-slate-400">
                    Core Capabilities · Synchronized with the 3D Antigravity Stage
                  </p>
                  <h2
                    id="capabilities-heading"
                    className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                  >
                    Content creation first—backed by paid ads and web craft
                  </h2>
                </div>

                {/* Interactive Segmented Category Filter with smooth animated highlight */}
                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0C101A] border border-slate-800 rounded-lg self-start lg:self-auto"
                  role="tablist"
                  aria-label="Filter capabilities by domain"
                >
                  {FILTER_TABS.map((tab) => {
                    const active = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(tab.id)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="capabilityFilterHighlight"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 bg-[#2563EB] rounded-md"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Selected Capability Compact Interactive Spotlight Strip */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCapability.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="mt-5 rounded-xl border border-slate-800 bg-[#0B101C] px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#60A5FA]">
                      Selected Focus · {selectedCapability.index} ·{' '}
                      {selectedCapability.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">
                      {selectedCapability.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                      {selectedCapability.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href="#stage"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>View Plate in 3D</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Compact Architectural Bento Grid with Smooth Filter Layout Animations */}
              <motion.div
                layout
                className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                <AnimatePresence mode="popLayout">
                  {visibleCapabilities.map((item, idx) => {
                    const isSelected = item.id === selectedCapabilityId;
                    return (
                      <motion.button
                        layout
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.035,
                          ease: EASE_OUT_EXPO,
                        }}
                        whileHover={{ y: -3 }}
                        onClick={() => handleSelectCapability(item)}
                        className={`text-left rounded-xl border p-5 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                          isSelected
                            ? 'bg-[#101728] border-[#3B82F6]'
                            : 'bg-[#0C101A] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          {/* Quiet unboxed metadata line — zero pill boxes */}
                          <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                            <span>
                              {item.index} · {item.categoryLabel}
                              {item.isCoreContent ? ' · Primary Focus' : ''}
                            </span>
                            <ArrowUpRight
                              className={`w-4 h-4 shrink-0 transition-transform ${
                                isSelected
                                  ? 'text-[#60A5FA] translate-x-0.5 -translate-y-0.5'
                                  : 'text-slate-500'
                              }`}
                            />
                          </div>

                          <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-xs font-medium text-[#60A5FA]">
                            {item.focusTag}
                          </p>

                          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                            {item.summary}
                          </p>
                        </div>

                        <ul className="pt-3.5 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-400 leading-relaxed">
                          {item.deliverables.map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Experience, Education & Why Hire Shaifan — Compact Zero-Gap Layout */}
          <section
            id="experience"
            className="py-10 lg:py-12 border-t border-slate-800/80 bg-[#080B13]"
            aria-labelledby="experience-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left: Verified Experience & Career Objective */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-7 space-y-5"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Track Record · Verified Creator Experience
                    </p>
                    <h2
                      id="experience-heading"
                      className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                    >
                      Hands-on content production and channel growth
                    </h2>
                  </div>

                  {EXPERIENCE.map((exp) => (
                    <motion.div
                      key={exp.role}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border border-slate-800 bg-[#0C101A] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-[#60A5FA]">
                          {exp.period}
                        </span>
                        <span>{exp.location}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold text-white">
                        {exp.role}
                      </h3>

                      <p className="mt-1.5 font-serif italic text-sm text-slate-300">
                        Outcome: {exp.headlineMetric} built organically through consistent scripting, editing, and SEO.
                      </p>

                      <ul className="mt-4 space-y-2.5 text-sm text-slate-300 leading-relaxed">
                        {exp.highlights.map((bullet, idx) => (
                          <motion.li
                            key={bullet}
                            initial={{ opacity: 0, x: -6 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.04,
                              ease: EASE_OUT_EXPO,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}

                  {/* Compact Career Objective + Education Card Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-800 bg-[#0C101A] p-5">
                      <p className="text-xs font-medium text-slate-400">
                        Career Objective
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {PROFILE.careerObjective}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#0C101A] p-5">
                      <p className="text-xs font-medium text-slate-400">Education</p>
                      <h3 className="mt-2 text-base font-semibold text-white">
                        {EDUCATION.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {EDUCATION.institution}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {EDUCATION.location}
                      </p>
                      <p className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                        Interests: {INTERESTS.join(' · ')}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Right: Hiring Highlights & Work Strengths */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-5 flex flex-col gap-4"
                >
                  {/* Value to Hiring Teams */}
                  <div className="rounded-xl border border-slate-800 bg-[#0C101A] p-5">
                    <p className="text-xs font-medium text-slate-400">
                      Hiring Highlights · Value to Your Team
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-white">
                      What I bring from day one
                    </h3>
                    <div className="mt-3.5 divide-y divide-slate-800/80">
                      {HIRING_PILLARS.map((pillar) => (
                        <div
                          key={pillar.index}
                          className="py-2.5 first:pt-0 last:pb-0"
                        >
                          <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                            {pillar.index}. {pillar.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Work Strengths */}
                  <div className="rounded-xl border border-slate-800 bg-[#0C101A] p-5">
                    <p className="text-xs font-medium text-slate-400">
                      Creator &amp; Team Strengths
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs text-slate-300 leading-relaxed">
                      {STRENGTHS.map((strength) => (
                        <li key={strength} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Clean Executive Contact & Resume Download Hub */}
          <WhatsAppShareHub
            onOpenResumeModal={() => setResumeModalOpen(true)}
            onPrintResume={handlePrintResume}
          />
        </main>

        {/* Compact Editorial Footer */}
        <footer className="border-t border-slate-800/80 py-6">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              <p className="text-slate-300 font-medium">{PROFILE.fullName}</p>
              <p className="mt-0.5">
                {PROFILE.location} · {PROFILE.phoneDisplay} · {PROFILE.email}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <a href="#stage" className="hover:text-slate-200 transition-colors">
                3D Stage
              </a>
              <a
                href="#capabilities"
                className="hover:text-slate-200 transition-colors"
              >
                Capabilities
              </a>
              <a
                href="#experience"
                className="hover:text-slate-200 transition-colors"
              >
                Experience
              </a>
              <a href="#resume" className="hover:text-slate-200 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Interactive Upgraded CV Modal */}
      <ResumePreviewModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onPrint={handlePrintResume}
      />

      {/* Dedicated Print-Only Upgraded 1-Page Executive CV */}
      <div className="hidden print-only">
        <ResumeDocumentContent />
      </div>
    </MotionConfig>
  );
}
