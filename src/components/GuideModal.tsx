import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { GuideArticle } from '../types/scholarship';

interface GuideModalProps {
  guide: GuideArticle | null;
  t: UIStrings;
  onClose: () => void;
}

export function GuideModal({ guide, t, onClose }: GuideModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!guide) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [guide, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [guide?.id]);

  if (!guide) return null;

  const handleCopySnippet = () => {
    if (!guide.templateSnippet) return;
    navigator.clipboard?.writeText(guide.templateSnippet).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-[#065F46] font-semibold">{guide.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.guides.closeGuide}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <h2
            id="guide-modal-title"
            className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug text-balance"
          >
            {guide.index}. {guide.title}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            {guide.summary}
          </p>

          <div className="space-y-2.5 pt-3 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900">
              {t.guides.actionChecklist}
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {guide.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#065F46] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {guide.templateSnippet && (
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  {t.guides.templateHeader}
                </span>
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                      <span>{t.guides.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.guides.copyTemplate}</span>
                    </>
                  )}
                </button>
              </div>
              <p
                dir="ltr"
                className="text-xs leading-relaxed text-slate-600 font-mono text-left"
              >
                {guide.templateSnippet}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
