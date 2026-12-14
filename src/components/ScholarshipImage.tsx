import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ScholarshipImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ScholarshipImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ScholarshipImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50 text-slate-600 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-8 h-8 text-emerald-800/70 mb-2" strokeWidth={1.6} />
        {fallbackLabel && (
          <span className="text-xs font-medium text-slate-500 text-center max-w-[20ch]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
