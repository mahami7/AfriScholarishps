import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  Square,
  X,
} from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import {
  ApplicationStatus,
  SavedScholarshipRecord,
  ScholarshipItem,
} from '../types/scholarship';
import { formatDeadlineMeta } from '../utils/dateAndStorage';
import { ScholarshipImage } from './ScholarshipImage';

interface ScholarshipDetailDrawerProps {
  item: ScholarshipItem | null;
  canonicalDocs: string[];
  savedRecord?: SavedScholarshipRecord;
  t: UIStrings;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onUpdateStatus: (id: string, status: ApplicationStatus) => void;
  onToggleDoc: (id: string, docKey: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = ['Interested', 'Preparing', 'Submitted'];

export function ScholarshipDetailDrawer({
  item,
  canonicalDocs,
  savedRecord,
  t,
  onClose,
  onToggleSave,
  onUpdateStatus,
  onToggleDoc,
  onUpdateNotes,
}: ScholarshipDetailDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [item?.id]);

  if (!item) return null;

  const isSaved = Boolean(savedRecord);
  const checkedDocs = savedRecord?.checkedDocs ?? [];
  const currentStatus = savedRecord?.status ?? 'Interested';
  const deadlineMeta = formatDeadlineMeta(item.deadlineDate, item.deadlineLabel);

  let urgentLabel: string | null = null;
  if (deadlineMeta.isUrgent) {
    urgentLabel =
      deadlineMeta.daysLeft === 0
        ? t.card.closesToday
        : t.card.closesInDays(deadlineMeta.daysLeft);
  }

  const handleCopyLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('category', item.category);
    url.searchParams.set('id', item.id);
    navigator.clipboard?.writeText(url.toString()).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const checkedCount = canonicalDocs.filter((key, idx) => {
    const localizedDoc = item.requiredDocuments[idx];
    return checkedDocs.includes(key) || (localizedDoc && checkedDocs.includes(localizedDoc));
  }).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-scholarship-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky drawer top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 truncate">
            <span className="text-[#065F46] font-semibold">
              {t.enums.category[item.category]}
            </span>
            <span aria-hidden="true">/</span>
            <span className="truncate">{item.hostCountry}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                  <span>{t.drawer.linkCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.drawer.copyLink}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(item.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#ECFDF5] border-[#065F46]/30 text-[#065F46]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={isSaved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isSaved ? t.card.saved : t.card.save}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.drawer.closeGuide}
              className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Cover & Header */}
        <div className="px-6 pt-6 pb-8 space-y-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/8] bg-slate-100">
            <ScholarshipImage
              src={item.imageUrl}
              alt={item.title}
              fallbackLabel={item.hostCountry}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{t.enums.funding[item.fundingType]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {item.studyLevels.map((lvl) => t.enums.studyLevel[lvl]).join(' / ')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.enums.scope[item.eligibilityScope]}</span>
            </div>

            <h2
              id="drawer-scholarship-title"
              className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance"
            >
              {item.title}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-slate-600">
              {t.drawer.offeredBy} {item.provider}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {item.summary}
            </p>
          </div>

          {/* Key Facts Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">{t.drawer.financialValue}</div>
              <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-900">
                {item.stipendDisplay}
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">{t.drawer.deadline}</div>
              <div
                className={`mt-1 font-mono tabular-nums text-sm font-semibold ${
                  deadlineMeta.isUrgent ? 'text-[#B45309]' : 'text-slate-900'
                }`}
              >
                {item.deadlineLabel}
                {urgentLabel ? ` (${urgentLabel})` : ''}
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">{t.drawer.languageLabel}</div>
              <div className="mt-1 text-sm font-semibold text-slate-900">
                {t.enums.languagePolicy[item.languagePolicy]}
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">{t.drawer.targetRegion}</div>
              <div className="mt-1 text-sm font-semibold text-slate-900">
                {t.enums.region[item.region]}
              </div>
            </div>
          </div>

          {/* Personal Application Tracker & Checklist */}
          <section className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {t.drawer.trackerTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.drawer.trackerSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onUpdateStatus(item.id, status)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSaved && currentStatus === status
                        ? 'bg-[#065F46] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.enums.status[status]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>{t.drawer.checklistTitle}</span>
                <span className="font-mono tabular-nums text-[#065F46]">
                  {t.drawer.docsProgress(checkedCount, item.requiredDocuments.length)}
                </span>
              </div>

              <ul className="space-y-1.5">
                {item.requiredDocuments.map((doc, idx) => {
                  const canonicalKey = canonicalDocs[idx] ?? doc;
                  const checked =
                    checkedDocs.includes(canonicalKey) || checkedDocs.includes(doc);
                  return (
                    <li key={canonicalKey}>
                      <button
                        type="button"
                        onClick={() => onToggleDoc(item.id, canonicalKey)}
                        className="w-full flex items-start gap-2.5 p-2 rounded-lg text-start text-sm hover:bg-white transition-colors cursor-pointer"
                      >
                        {checked ? (
                          <CheckSquare
                            className="w-4 h-4 text-[#065F46] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            checked ? 'text-slate-500 line-through' : 'text-slate-800'
                          }
                        >
                          {doc}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <label
                htmlFor="scholar-notes"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.drawer.notesLabel}
              </label>
              <textarea
                id="scholar-notes"
                rows={2}
                value={savedRecord?.notes ?? ''}
                onChange={(e) => onUpdateNotes(item.id, e.target.value)}
                placeholder={t.drawer.notesPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#065F46]"
              />
            </div>
          </section>

          {/* Financial Coverage */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.drawer.sectionBenefits}
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {item.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#065F46] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* African Student Eligibility */}
          <section className="pt-6 border-t border-slate-200 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.drawer.sectionEligibility}
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {item.eligibilityCriteria.map((criterion) => (
                <li key={criterion} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 pt-1">
              {t.drawer.eligibleFields} {item.fieldsOfStudy.join(' · ')}
            </p>
          </section>

          {/* Step-by-Step Application Process */}
          <section className="pt-6 border-t border-slate-200 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.drawer.sectionSteps}
            </h3>
            <ol className="space-y-3">
              {item.applicationSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#065F46] bg-[#ECFDF5] px-2 py-0.5 rounded mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 mt-auto px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            {t.drawer.footerNote}
          </div>
          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.drawer.officialPortal}</span>
            <ExternalLink className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
