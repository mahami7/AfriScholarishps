import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import {
  AfricanEligibilityScope,
  DestinationRegion,
  ScholarshipItem,
  StudyLevel,
} from '../types/scholarship';

export interface MatcherCriteria {
  level: StudyLevel | 'all';
  scope: AfricanEligibilityScope | 'all';
  noIeltsOnly: boolean;
  region: DestinationRegion | 'all';
}

interface EligibilityMatcherModalProps {
  isOpen: boolean;
  scholarships: ScholarshipItem[];
  t: UIStrings;
  onClose: () => void;
  onApplyMatches: (criteria: MatcherCriteria) => void;
}

const LEVEL_KEYS: Array<StudyLevel | 'all'> = [
  'all',
  'Bachelor',
  'Master',
  'PhD',
  'Professional',
];

const SCOPE_KEYS: Array<
  'all' | 'Sub-Saharan Africa' | 'Commonwealth Africa' | 'AU Member States'
> = ['all', 'Sub-Saharan Africa', 'Commonwealth Africa', 'AU Member States'];

const REGION_KEYS: Array<DestinationRegion | 'all'> = [
  'all',
  'Europe',
  'United Kingdom',
  'North America',
  'Asia',
  'Intra-Africa',
  'Oceania',
];

export function EligibilityMatcherModal({
  isOpen,
  scholarships,
  t,
  onClose,
  onApplyMatches,
}: EligibilityMatcherModalProps) {
  const [level, setLevel] = useState<StudyLevel | 'all'>('Master');
  const [scope, setScope] = useState<AfricanEligibilityScope | 'all'>('all');
  const [noIeltsOnly, setNoIeltsOnly] = useState(false);
  const [region, setRegion] = useState<DestinationRegion | 'all'>('all');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const matchCount = useMemo(() => {
    return scholarships.filter((item) => {
      if (level !== 'all' && !item.studyLevels.includes(level)) return false;
      if (scope !== 'all') {
        const compatible =
          item.eligibilityScope === 'All African Countries' ||
          item.eligibilityScope === 'AU Member States' ||
          item.eligibilityScope === scope;
        if (!compatible) return false;
      }
      if (
        noIeltsOnly &&
        item.languagePolicy !== 'No IELTS Required' &&
        item.languagePolicy !== 'MOI Accepted'
      ) {
        return false;
      }
      if (region !== 'all' && item.region !== region) return false;
      return true;
    }).length;
  }, [scholarships, level, scope, noIeltsOnly, region]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="matcher-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="matcher-title" className="text-lg font-bold text-slate-900">
              {t.matcher.title}
            </h2>
            <p className="text-xs text-slate-500">{t.matcher.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.matcher.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label
              htmlFor="matcher-level"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {t.matcher.levelLabel}
            </label>
            <select
              id="matcher-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as StudyLevel | 'all')}
              className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#065F46]"
            >
              {LEVEL_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.matcher.levelOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="matcher-scope"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {t.matcher.scopeLabel}
            </label>
            <select
              id="matcher-scope"
              value={scope}
              onChange={(e) =>
                setScope(e.target.value as AfricanEligibilityScope | 'all')
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#065F46]"
            >
              {SCOPE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.matcher.scopeOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="matcher-region"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {t.matcher.regionLabel}
            </label>
            <select
              id="matcher-region"
              value={region}
              onChange={(e) =>
                setRegion(e.target.value as DestinationRegion | 'all')
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#065F46]"
            >
              {REGION_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.matcher.regionOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {t.matcher.noIeltsTitle}
              </div>
              <div className="text-xs text-slate-500">
                {t.matcher.noIeltsDesc}
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={noIeltsOnly}
              onClick={() => setNoIeltsOnly((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                noIeltsOnly ? 'bg-[#065F46]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  noIeltsOnly
                    ? 'translate-x-5 rtl:-translate-x-5'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <div className="text-sm text-slate-700">
            <span className="font-mono tabular-nums font-bold text-[#065F46]">
              {matchCount}
            </span>{' '}
            {matchCount === 1
              ? t.matcher.programMatchSingular
              : t.matcher.programMatchPlural}{' '}
            {t.matcher.yourProfile}
          </div>

          <button
            type="button"
            onClick={() =>
              onApplyMatches({ level, scope, noIeltsOnly, region })
            }
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.matcher.showMatches}</span>
            <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
