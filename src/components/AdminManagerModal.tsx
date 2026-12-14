import { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  Edit3,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { CAMPUS_IMAGES } from '../data/scholarships';
import { UIStrings } from '../i18n/translations';
import {
  createOrUpdateScholarship,
  deleteScholarshipFromCloud,
  ensureStarterCatalogSynced,
  FirestoreScholarshipDoc,
} from '../services/scholarshipService';
import {
  AfricanEligibilityScope,
  DestinationRegion,
  FundingType,
  LanguagePolicy,
  OpportunityCategory,
  ScholarshipItem,
  StudyLevel,
} from '../types/scholarship';

interface AdminManagerModalProps {
  isOpen: boolean;
  user: User | null;
  isAdmin: boolean;
  isCloudSeeded: boolean;
  scholarships: FirestoreScholarshipDoc[];
  t: UIStrings;
  onClose: () => void;
  onSignInGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

interface FormState {
  id: string;
  title: string;
  provider: string;
  category: OpportunityCategory;
  hostCountry: string;
  region: DestinationRegion;
  imageUrl: string;
  studyLevels: StudyLevel[];
  fundingType: FundingType;
  stipendDisplay: string;
  annualValueUsd: string;
  deadlineDate: string;
  deadlineLabel: string;
  eligibilityScope: AfricanEligibilityScope;
  languagePolicy: LanguagePolicy;
  officialUrl: string;
  fieldsOfStudyText: string;
  summary: string;
  benefitsText: string;
  eligibilityText: string;
  documentsText: string;
  stepsText: string;
  isPublished: boolean;
}

const IMAGE_PRESETS: Array<{ label: string; url: string }> = [
  { label: 'Africa Research Hub', url: CAMPUS_IMAGES.africa },
  { label: 'Europe Campus', url: CAMPUS_IMAGES.europe },
  { label: 'United Kingdom Quadrangle', url: CAMPUS_IMAGES.uk },
  { label: 'Asia Innovation Campus', url: CAMPUS_IMAGES.asia },
  { label: 'Global African Scholars', url: CAMPUS_IMAGES.hero },
];

const ALL_STUDY_LEVELS: StudyLevel[] = [
  'Bachelor',
  'Master',
  'PhD',
  'Postdoc',
  'Professional',
];

function createEmptyForm(): FormState {
  return {
    id: '',
    title: '',
    provider: '',
    category: 'scholarship',
    hostCountry: '',
    region: 'Europe',
    imageUrl: CAMPUS_IMAGES.europe,
    studyLevels: ['Master'],
    fundingType: 'Fully Funded',
    stipendDisplay: '€1,200 / month + Full Tuition',
    annualValueUsd: '25000',
    deadlineDate: '2027-03-31',
    deadlineLabel: 'Mar 31, 2027',
    eligibilityScope: 'All African Countries',
    languagePolicy: 'MOI Accepted',
    officialUrl: 'https://',
    fieldsOfStudyText: 'Engineering, Public Health, Computer Science, Economics',
    summary: '',
    benefitsText:
      '100% tuition fee waiver\nMonthly living stipend\nRound-trip economy airfare\nHealth insurance coverage',
    eligibilityText:
      'Citizen of an African country\nStrong academic record\nCompleted Bachelor or relevant qualification',
    documentsText:
      'Official Academic Transcripts\nDegree Certificate\nTwo Recommendation Letters\nValid Passport\nStatement of Purpose',
    stepsText:
      'Prepare certified academic transcripts and motivation letter.\nSubmit online application on the official scholarship portal.\nComplete interview screening if shortlisted.',
    isPublished: true,
  };
}

function itemToForm(item: FirestoreScholarshipDoc): FormState {
  return {
    id: item.id,
    title: item.title,
    provider: item.provider,
    category: item.category,
    hostCountry: item.hostCountry,
    region: item.region,
    imageUrl: item.imageUrl || CAMPUS_IMAGES.africa,
    studyLevels: item.studyLevels.length > 0 ? item.studyLevels : ['Master'],
    fundingType: item.fundingType,
    stipendDisplay: item.stipendDisplay,
    annualValueUsd: String(item.annualValueUsd ?? 0),
    deadlineDate: item.deadlineDate,
    deadlineLabel: item.deadlineLabel,
    eligibilityScope: item.eligibilityScope,
    languagePolicy: item.languagePolicy,
    officialUrl: item.officialUrl,
    fieldsOfStudyText: item.fieldsOfStudy.join(', '),
    summary: item.summary,
    benefitsText: item.benefits.join('\n'),
    eligibilityText: item.eligibilityCriteria.join('\n'),
    documentsText: item.requiredDocuments.join('\n'),
    stepsText: item.applicationSteps.join('\n'),
    isPublished: item.isPublished ?? true,
  };
}

function formatDeadlineFromIso(iso: string): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return iso;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function AdminManagerModal({
  isOpen,
  user,
  isAdmin,
  isCloudSeeded,
  scholarships,
  t,
  onClose,
  onSignInGoogle,
  onSignOut,
}: AdminManagerModalProps) {
  const [activeTab, setActiveTab] = useState<'manage' | 'form'>('manage');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(() => createEmptyForm());
  const [filterText, setFilterText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const filteredList = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return scholarships;
    return scholarships.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.hostCountry.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q)
    );
  }, [scholarships, filterText]);

  if (!isOpen) return null;

  const startAddNew = () => {
    setEditingId(null);
    setForm(createEmptyForm());
    setFeedback(null);
    setActiveTab('form');
  };

  const startEdit = (item: FirestoreScholarshipDoc) => {
    setEditingId(item.id);
    setForm(itemToForm(item));
    setFeedback(null);
    setActiveTab('form');
  };

  const handleToggleLevel = (lvl: StudyLevel) => {
    setForm((prev) => {
      const exists = prev.studyLevels.includes(lvl);
      const next = exists
        ? prev.studyLevels.filter((x) => x !== lvl)
        : [...prev.studyLevels, lvl];
      return {
        ...prev,
        studyLevels: next.length > 0 ? next : [lvl],
      };
    });
  };

  const handleSyncStarter = async () => {
    if (!user) return;
    setIsSyncing(true);
    setFeedback(null);
    try {
      await ensureStarterCatalogSynced(user.uid);
      setFeedback({ type: 'success', text: t.admin.feedbackSynced });
    } catch {
      setFeedback({ type: 'error', text: t.admin.feedbackError });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    setIsSubmitting(true);
    setFeedback(null);
    try {
      await deleteScholarshipFromCloud(id, user.uid);
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: t.admin.feedbackDeleted });
    } catch {
      setFeedback({ type: 'error', text: t.admin.feedbackError });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    setFeedback(null);

    const payload: ScholarshipItem & { isPublished: boolean } = {
      id: editingId || form.id || form.title,
      title: form.title,
      provider: form.provider,
      category: form.category,
      hostCountry: form.hostCountry,
      region: form.region,
      imageUrl: form.imageUrl,
      studyLevels: form.studyLevels,
      fundingType: form.fundingType,
      stipendDisplay: form.stipendDisplay,
      annualValueUsd: Number(form.annualValueUsd) || 0,
      deadlineDate: form.deadlineDate,
      deadlineLabel: form.deadlineLabel || formatDeadlineFromIso(form.deadlineDate),
      eligibilityScope: form.eligibilityScope,
      languagePolicy: form.languagePolicy,
      fieldsOfStudy: form.fieldsOfStudyText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary: form.summary,
      benefits: form.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      eligibilityCriteria: form.eligibilityText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      requiredDocuments: form.documentsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      applicationSteps: form.stepsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      officialUrl: form.officialUrl,
      isPublished: form.isPublished,
    };

    try {
      await createOrUpdateScholarship(payload, user.uid, Boolean(editingId));
      setFeedback({ type: 'success', text: t.admin.feedbackSaved });
      setEditingId(null);
      setForm(createEmptyForm());
      setActiveTab('manage');
    } catch {
      setFeedback({ type: 'error', text: t.admin.feedbackError });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#065F46] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="admin-portal-title"
                className="text-base sm:text-lg font-bold text-slate-900 truncate"
              >
                {t.admin.portalTitle}
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {t.admin.portalSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user && (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.admin.signOut}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.admin.close}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="max-w-md mx-auto py-10 text-center space-y-4">
              <ShieldCheck
                className="w-10 h-10 text-[#065F46] mx-auto"
                aria-hidden="true"
              />
              <h3 className="text-xl font-bold text-slate-900">
                {t.admin.signInTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.admin.signInDesc}
              </p>
              <button
                type="button"
                onClick={onSignInGoogle}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
              >
                <span>{t.admin.signInGoogle}</span>
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto py-10 text-center space-y-4">
              <h3 className="text-xl font-bold text-slate-900">
                {t.admin.notAdminTitle}
              </h3>
              <p className="text-sm text-slate-600">
                {t.admin.signedInAs}{' '}
                <span className="font-mono font-semibold text-slate-900">
                  {user.email}
                </span>
                . {t.admin.notAdminDesc}
              </p>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>{t.admin.signOut}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top Controls & Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('manage');
                      setFeedback(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'manage'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.admin.tabManage} ({scholarships.length})
                  </button>
                  <button
                    type="button"
                    onClick={startAddNew}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'form' && !editingId
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.admin.tabAdd}</span>
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('form')}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeTab === 'form'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.admin.tabEdit}
                    </button>
                  )}
                </div>

                <div className="text-xs text-slate-500">
                  {t.admin.signedInAs}{' '}
                  <span className="font-mono font-medium text-slate-800">
                    {user.email}
                  </span>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-xs font-medium ${
                    feedback.type === 'success'
                      ? 'bg-[#ECFDF5] border-[#065F46]/30 text-[#065F46]'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {feedback.type === 'success' && (
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              {activeTab === 'manage' ? (
                <div className="space-y-4">
                  {!isCloudSeeded && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {t.admin.syncBannerTitle}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {t.admin.syncBannerDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isSyncing}
                        onClick={handleSyncStarter}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#047857] disabled:opacity-60 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isSyncing ? t.admin.syncing : t.admin.syncButton}</span>
                      </button>
                    </div>
                  )}

                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      placeholder={t.admin.searchPlaceholder}
                      className="w-full min-h-[40px] ps-9 pe-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#065F46]"
                    />
                  </div>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {filteredList.map((item) => {
                      const confirming = confirmDeleteId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-[#065F46]">
                                {t.enums.category[item.category]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.hostCountry}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {item.deadlineLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  item.isPublished !== false
                                    ? 'text-[#065F46] font-medium'
                                    : 'text-[#B45309] font-medium'
                                }
                              >
                                {item.isPublished !== false
                                  ? t.admin.published
                                  : t.admin.draft}
                              </span>
                            </div>
                            <div className="mt-1 text-sm font-bold text-slate-900 truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {item.provider}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {confirming ? (
                              <>
                                <button
                                  type="button"
                                  disabled={isSubmitting}
                                  onClick={() => handleDelete(item.id)}
                                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                                >
                                  <span>{t.admin.confirmDelete}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="inline-flex items-center min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                                >
                                  {t.admin.cancel}
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => startEdit(item)}
                                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.admin.edit}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.admin.delete}</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.title} *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={3}
                        maxLength={180}
                        value={form.title}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, title: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.provider} *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={160}
                        value={form.provider}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, provider: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.category}
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            category: e.target.value as OpportunityCategory,
                          }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        <option value="scholarship">{t.enums.category.scholarship}</option>
                        <option value="fellowship">{t.enums.category.fellowship}</option>
                        <option value="internship">{t.enums.category.internship}</option>
                        <option value="exchange">{t.enums.category.exchange}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.hostCountry} *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={form.hostCountry}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, hostCountry: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.region}
                      </label>
                      <select
                        value={form.region}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            region: e.target.value as DestinationRegion,
                          }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        <option value="Europe">{t.enums.region.Europe}</option>
                        <option value="United Kingdom">
                          {t.enums.region['United Kingdom']}
                        </option>
                        <option value="North America">
                          {t.enums.region['North America']}
                        </option>
                        <option value="Asia">{t.enums.region.Asia}</option>
                        <option value="Intra-Africa">
                          {t.enums.region['Intra-Africa']}
                        </option>
                        <option value="Oceania">{t.enums.region.Oceania}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.coverPreset}
                      </label>
                      <select
                        value={form.imageUrl}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, imageUrl: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.fundingType}
                      </label>
                      <select
                        value={form.fundingType}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            fundingType: e.target.value as FundingType,
                          }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        <option value="Fully Funded">
                          {t.enums.funding['Fully Funded']}
                        </option>
                        <option value="Tuition + Stipend">
                          {t.enums.funding['Tuition + Stipend']}
                        </option>
                        <option value="Partial Funding">
                          {t.enums.funding['Partial Funding']}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.stipendDisplay} *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={form.stipendDisplay}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, stipendDisplay: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.deadlineDate} *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.deadlineDate}
                        onChange={(e) => {
                          const iso = e.target.value;
                          setForm((p) => ({
                            ...p,
                            deadlineDate: iso,
                            deadlineLabel: formatDeadlineFromIso(iso),
                          }));
                        }}
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.deadlineLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={form.deadlineLabel}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, deadlineLabel: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.eligibilityScope}
                      </label>
                      <select
                        value={form.eligibilityScope}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            eligibilityScope: e.target.value as AfricanEligibilityScope,
                          }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        <option value="All African Countries">
                          {t.enums.scope['All African Countries']}
                        </option>
                        <option value="Sub-Saharan Africa">
                          {t.enums.scope['Sub-Saharan Africa']}
                        </option>
                        <option value="Commonwealth Africa">
                          {t.enums.scope['Commonwealth Africa']}
                        </option>
                        <option value="AU Member States">
                          {t.enums.scope['AU Member States']}
                        </option>
                        <option value="Francophone Africa">
                          {t.enums.scope['Francophone Africa']}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.languagePolicy}
                      </label>
                      <select
                        value={form.languagePolicy}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            languagePolicy: e.target.value as LanguagePolicy,
                          }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      >
                        <option value="No IELTS Required">
                          {t.enums.languagePolicy['No IELTS Required']}
                        </option>
                        <option value="MOI Accepted">
                          {t.enums.languagePolicy['MOI Accepted']}
                        </option>
                        <option value="IELTS / TOEFL Required">
                          {t.enums.languagePolicy['IELTS / TOEFL Required']}
                        </option>
                        <option value="French or English">
                          {t.enums.languagePolicy['French or English']}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.officialUrl} *
                      </label>
                      <input
                        type="url"
                        required
                        maxLength={400}
                        placeholder="https://..."
                        value={form.officialUrl}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, officialUrl: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.annualValueUsd}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={1000000}
                        value={form.annualValueUsd}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, annualValueUsd: e.target.value }))
                        }
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-1.5">
                      {t.admin.form.studyLevels}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ALL_STUDY_LEVELS.map((lvl) => {
                        const active = form.studyLevels.includes(lvl);
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => handleToggleLevel(lvl)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#065F46] border-[#065F46] text-white'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {t.enums.studyLevel[lvl]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.form.fieldsOfStudy}
                    </label>
                    <input
                      type="text"
                      value={form.fieldsOfStudyText}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, fieldsOfStudyText: e.target.value }))
                      }
                      className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.admin.form.summary} *
                    </label>
                    <textarea
                      required
                      minLength={10}
                      maxLength={800}
                      rows={3}
                      value={form.summary}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, summary: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.benefits}
                      </label>
                      <textarea
                        rows={4}
                        value={form.benefitsText}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, benefitsText: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.eligibilityCriteria}
                      </label>
                      <textarea
                        rows={4}
                        value={form.eligibilityText}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, eligibilityText: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.requiredDocuments}
                      </label>
                      <textarea
                        rows={4}
                        value={form.documentsText}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, documentsText: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.admin.form.applicationSteps}
                      </label>
                      <textarea
                        rows={4}
                        value={form.stepsText}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, stepsText: e.target.value }))
                        }
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#065F46]"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, isPublished: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#065F46]"
                    />
                    <span>{t.admin.form.publishImmediately}</span>
                  </label>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setForm(createEmptyForm());
                      }}
                      className="min-h-[40px] px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      {t.admin.form.resetForm}
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#047857] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {isSubmitting
                        ? t.admin.form.saving
                        : editingId
                        ? t.admin.form.saveChanges
                        : t.admin.form.saveNew}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
