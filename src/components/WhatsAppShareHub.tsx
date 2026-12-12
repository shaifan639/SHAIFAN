import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { PortraitFrame } from './PortraitFrame';

interface WhatsAppShareHubProps {
  onOpenResumeModal: () => void;
  onPrintResume: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WhatsAppShareHub({
  onOpenResumeModal,
  onPrintResume,
}: WhatsAppShareHubProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const rawOrigin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const shareableOrigin = rawOrigin.replace('://ais-dev-', '://ais-pre-');
  const cleanPath =
    typeof window !== 'undefined' && window.location.pathname !== '/'
      ? window.location.pathname
      : '';
  const portfolioUrl = `${shareableOrigin}${cleanPath}`;

  const hireDirectWhatsAppHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${PROFILE.fullName}, I reviewed your digital portfolio and would like to connect regarding an opportunity.`
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <section
      id="resume"
      className="py-10 lg:py-12 border-t border-slate-800/80"
      aria-labelledby="resume-hub-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="rounded-2xl border border-slate-800 bg-[#0B0F19] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Executive Invitation & Portrait */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <PortraitFrame sizeClass="w-12 h-12" />
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Direct Hiring Contact · {PROFILE.location}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                </div>
              </div>

              <h2
                id="resume-hub-heading"
                className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              >
                Ready to elevate your brand’s social content, video reach, and digital growth.
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 max-w-xl">
                Available for Social Media Content Creator, Channel Manager, and Digital Marketing roles in Hyderabad or remote—combining high-retention video storytelling with WhatsApp follow-up, Meta &amp; Google Ads, and Vibe-Coded web assets.
              </p>

              {/* Primary Executive Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  href={hireDirectWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </motion.a>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                >
                  <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>Preview Upgraded CV</span>
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-transparent hover:bg-[#141B2D] border border-slate-800 text-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Copy Portfolio Link</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Right: Clean Direct Channels & Document Downloads */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-slate-800/80 lg:pl-10">
              <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
                <a
                  href={`tel:+91${PROFILE.phoneRaw}`}
                  className="py-4 flex items-center justify-between gap-4 text-sm group transition-colors"
                >
                  <span className="flex items-center gap-3 text-slate-300 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span>Phone &amp; WhatsApp</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 group-hover:text-white tabular-nums">
                    <span>{PROFILE.phoneDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#60A5FA] transition-colors" />
                  </span>
                </a>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    'Interview Opportunity — Shaifan Ahmed'
                  )}`}
                  className="py-4 flex items-center justify-between gap-4 text-sm group transition-colors"
                >
                  <span className="flex items-center gap-3 text-slate-300 group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span>Email</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 group-hover:text-white truncate max-w-[220px]">
                    <span className="truncate">{PROFILE.email}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#60A5FA] shrink-0 transition-colors" />
                  </span>
                </a>

                <div className="py-4 flex items-center justify-between gap-4 text-sm">
                  <span className="flex items-center gap-3 text-slate-300">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Location</span>
                  </span>
                  <span className="text-xs text-slate-400 text-right">
                    Rajendra Nagar, Hyderabad
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onPrintResume}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print / Save PDF</span>
                </button>

                <a
                  href={PROFILE.originalPdfPath}
                  download="Shaifan_Ahmed_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Original PDF</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
