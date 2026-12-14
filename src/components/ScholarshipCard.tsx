import { ArrowUpRight, Bookmark, Clock } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import {
  SavedScholarshipRecord,
  ScholarshipItem,
} from '../types/scholarship';
import { formatDeadlineMeta } from '../utils/dateAndStorage';
import { ScholarshipImage } from './ScholarshipImage';

interface ScholarshipCardProps {
  item: ScholarshipItem;
  savedRecord?: SavedScholarshipRecord;
  t: UIStrings;
  onSelect: (item: ScholarshipItem) => void;
  onToggleSave: (id: string) => void;
}

export function ScholarshipCard({
  item,
  savedRecord,
  t,
  onSelect,
  onToggleSave,
}: ScholarshipCardProps) {
  const isSaved = Boolean(savedRecord);
  const deadlineMeta = formatDeadlineMeta(item.deadlineDate, item.deadlineLabel);
  const docsDone = savedRecord?.checkedDocs.length ?? 0;
  const totalDocs = item.requiredDocuments.length;

  const localizedLevels = item.studyLevels
    .map((lvl) => t.enums.studyLevel[lvl])
    .join(' / ');

  let urgentLabel: string | null = null;
  if (deadlineMeta.isUrgent) {
    urgentLabel =
      deadlineMeta.daysLeft === 0
        ? t.card.closesToday
        : t.card.closesInDays(deadlineMeta.daysLeft);
  }

  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-300">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#065F46] cursor-pointer"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <ScholarshipImage
            src={item.imageUrl}
            alt={`${item.title} — ${item.hostCountry}`}
            fallbackLabel={item.hostCountry}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div className="px-5 pt-5 pb-3">
          {/* Unboxed metadata kicker with typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500">
            <span className="text-[#065F46] font-semibold">
              {t.enums.category[item.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.enums.funding[item.fundingType]}</span>
            <span aria-hidden="true">·</span>
            <span>{item.hostCountry}</span>
          </div>

          <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 line-clamp-2 group-hover:text-[#065F46] transition-colors">
            {item.title}
          </h3>

          <p className="mt-1 text-xs font-medium text-slate-500 truncate">
            {item.provider}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
            {item.summary}
          </p>
        </div>
      </button>

      <div className="mt-auto px-5 pb-5">
        <div className="pt-3.5 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
          <div>
            <div className="text-slate-500">{t.card.awardStipend}</div>
            <div className="mt-0.5 font-mono tabular-nums font-semibold text-slate-900 truncate">
              {item.stipendDisplay}
            </div>
          </div>

          <div>
            <div className="text-slate-500">{t.card.deadline}</div>
            <div className="mt-0.5 flex items-center gap-1 font-mono tabular-nums font-semibold">
              {urgentLabel ? (
                <span className="inline-flex items-center gap-1 text-[#B45309]">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{urgentLabel}</span>
                </span>
              ) : (
                <span className="text-slate-900 truncate">
                  {deadlineMeta.isClosed ? t.card.nextCycle : item.deadlineLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="truncate">
            {localizedLevels} · {t.enums.languagePolicy[item.languagePolicy]}
          </span>
          {isSaved && (
            <span className="font-mono tabular-nums text-[#065F46] font-medium whitespace-nowrap shrink-0">
              {t.card.docsReadyCount(docsDone, totalDocs)}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.card.viewFullGuide}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `${t.card.saved}: ${item.title}` : `${t.card.save}: ${item.title}`}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-[#ECFDF5] border-[#065F46]/30 text-[#065F46]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isSaved ? t.card.saved : t.card.save}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
