import { useState } from 'react';
import { PROFILE } from '../data/resumeData';

interface PortraitFrameProps {
  className?: string;
  sizeClass?: string;
  alt?: string;
}

export function PortraitFrame({
  className = '',
  sizeClass = 'w-16 h-16',
  alt = `${PROFILE.fullName} studio portrait`,
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-slate-700 flex items-center justify-center text-slate-200 font-semibold font-display select-none ${className}`}
        aria-label={alt}
      >
        SA
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-xl overflow-hidden border border-slate-700/80 bg-[#0F172A] shrink-0 ${className}`}
    >
      <img
        src={PROFILE.portraitPath}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}
