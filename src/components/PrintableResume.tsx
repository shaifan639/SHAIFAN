import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Printer, X } from 'lucide-react';
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  INTERESTS,
  PROFILE,
  STRENGTHS,
} from '../data/resumeData';

interface ResumeDocumentContentProps {
  compact?: boolean;
}

export function ResumeDocumentContent({ compact = false }: ResumeDocumentContentProps) {
  return (
    <article
      className={`bg-white text-slate-900 ${
        compact ? 'p-6 sm:p-8' : 'p-8 sm:p-10'
      } max-w-[820px] mx-auto`}
    >
      {/* Header with real studio portrait */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-5">
          <img
            src={PROFILE.portraitPath}
            alt={PROFILE.fullName}
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-xl object-cover object-top border border-slate-200 shrink-0"
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 font-display">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
              {PROFILE.headlineRole}
            </p>
            <p className="mt-1.5 text-xs text-slate-600">
              {PROFILE.location} · {PROFILE.phoneDisplay} · {PROFILE.email}
            </p>
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
          Professional Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{PROFILE.summary}</p>
      </section>

      {/* Core Capabilities (Deduplicated + Upgraded with Meta Ads, Google Ads & Vibe Coding) */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
          Core Skills &amp; Digital Capabilities
        </h2>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
          {CAPABILITIES.map((cap) => (
            <div key={cap.id} className="pb-2 border-b border-slate-100">
              <p className="text-sm font-semibold text-slate-900">{cap.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                {cap.focusTag} — {cap.deliverables[0]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
          Work Experience
        </h2>
        {EXPERIENCE.map((exp) => (
          <div key={exp.role} className="mt-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">{exp.role}</h3>
              <span className="text-xs font-medium text-slate-600 font-mono tabular-nums">
                {exp.period} · {exp.location}
              </span>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {exp.highlights.map((bullet) => (
                <li key={bullet} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Two-Column Education & Strengths */}
      <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200">
        <div>
          <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
            Education
          </h2>
          <p className="mt-2 text-sm font-semibold text-slate-900">{EDUCATION.degree}</p>
          <p className="text-xs text-slate-600">
            {EDUCATION.institution}, {EDUCATION.location}
          </p>

          <h2 className="mt-5 text-xs font-semibold text-slate-500 tracking-wide">
            Personal Details
          </h2>
          <dl className="mt-2 space-y-1 text-xs text-slate-700">
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900 w-24 shrink-0">Address:</dt>
              <dd>{PROFILE.fullAddress}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900 w-24 shrink-0">Date of Birth:</dt>
              <dd className="tabular-nums">{PROFILE.dob}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-slate-900 w-24 shrink-0">Nationality:</dt>
              <dd>
                {PROFILE.nationality} · {PROFILE.gender} · {PROFILE.maritalStatus}
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-slate-500 tracking-wide">
            Key Strengths
          </h2>
          <ul className="mt-2 space-y-1 text-xs text-slate-700 list-disc pl-4">
            {STRENGTHS.slice(0, 5).map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>

          <h2 className="mt-4 text-xs font-semibold text-slate-500 tracking-wide">
            Interests
          </h2>
          <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
            {INTERESTS.join(' · ')}
          </p>
        </div>
      </section>

      {/* Declaration */}
      <footer className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p>{PROFILE.declaration}</p>
        <p className="font-semibold text-slate-800">{PROFILE.fullName}</p>
      </footer>
    </article>
  );
}

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
}

export function ResumePreviewModal({
  isOpen,
  onClose,
  onPrint,
}: ResumePreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Upgraded Executive Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[880px] max-h-[90vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-slate-900 text-white border-b border-slate-800">
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  Executive Resume — {PROFILE.fullName}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  ATS-ready format · Paid Ads, Vibe Coding &amp; Content Growth
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  aria-label="Close resume preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto flex-1 bg-slate-100 p-4 sm:p-6">
              <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
                <ResumeDocumentContent compact />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
