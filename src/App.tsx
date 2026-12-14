import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Globe,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AdminManagerModal } from './components/AdminManagerModal';
import {
  EligibilityMatcherModal,
  MatcherCriteria,
} from './components/EligibilityMatcherModal';
import { GuideModal } from './components/GuideModal';
import { ScholarshipCard } from './components/ScholarshipCard';
import { ScholarshipDetailDrawer } from './components/ScholarshipDetailDrawer';
import { ScholarshipImage } from './components/ScholarshipImage';
import { getLocalizedGuide, getLocalizedScholarship } from './data/localizedContent';
import {
  CAMPUS_IMAGES,
  SCHOLARSHIPS,
  STUDENT_GUIDES,
} from './data/scholarships';
import { auth, googleProvider } from './firebase';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  UI_TRANSLATIONS,
} from './i18n/translations';
import {
  checkIsAdminUser,
  checkIsCatalogSeeded,
  FirestoreScholarshipDoc,
  subscribeToAdminScholarships,
  subscribeToPublicScholarships,
} from './services/scholarshipService';
import {
  AfricanEligibilityScope,
  ApplicationStatus,
  DestinationRegion,
  FundingType,
  OpportunityCategory,
  SavedScholarshipRecord,
  StudyLevel,
} from './types/scholarship';
import {
  createInitialRecord,
  getDaysRemaining,
  loadSavedRecords,
  persistSavedRecords,
} from './utils/dateAndStorage';

type CategoryTab = 'all' | OpportunityCategory | 'saved';
type SortOption = 'deadline' | 'value' | 'title';

const LANG_STORAGE_KEY = 'afrischolar_lang_v1';

const VALID_CATEGORIES: CategoryTab[] = [
  'all',
  'scholarship',
  'fellowship',
  'internship',
  'exchange',
  'saved',
];

const VALID_LANGS: LanguageCode[] = ['en', 'fr', 'ar'];

function readInitialLanguage(): LanguageCode {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang') as LanguageCode | null;
    if (paramLang && VALID_LANGS.includes(paramLang)) {
      return paramLang;
    }
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
    if (stored && VALID_LANGS.includes(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage/URL read errors
  }
  return 'en';
}

function readInitialCategoryFromUrl(): CategoryTab {
  try {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category') as CategoryTab | null;
    if (cat && VALID_CATEGORIES.includes(cat)) {
      return cat;
    }
  } catch {
    // Ignore URL parse errors
  }
  return 'scholarship';
}

function readInitialItemIdFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
  } catch {
    // Ignore URL parse errors
  }
  return null;
}

const REGION_SPOTLIGHT_META: Array<{
  region: 'Europe' | 'United Kingdom' | 'Intra-Africa' | 'Asia';
  image: string;
}> = [
  { region: 'Europe', image: CAMPUS_IMAGES.europe },
  { region: 'United Kingdom', image: CAMPUS_IMAGES.uk },
  { region: 'Intra-Africa', image: CAMPUS_IMAGES.africa },
  { region: 'Asia', image: CAMPUS_IMAGES.asia },
];

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => readInitialLanguage());
  const [activeCategory, setActiveCategory] = useState<CategoryTab>(() =>
    readInitialCategoryFromUrl()
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<StudyLevel | 'all'>('all');
  const [selectedFunding, setSelectedFunding] = useState<FundingType | 'all'>('all');
  const [selectedRegion, setSelectedRegion] = useState<DestinationRegion | 'all'>('all');
  const [selectedScope, setSelectedScope] = useState<AfricanEligibilityScope | 'all'>('all');
  const [noIeltsOnly, setNoIeltsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('deadline');

  const [savedRecords, setSavedRecords] = useState<Record<string, SavedScholarshipRecord>>(() =>
    loadSavedRecords()
  );
  const [selectedItemId, setSelectedItemId] = useState<string | null>(() =>
    readInitialItemIdFromUrl()
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Firebase Auth & Live Cloud Catalog State
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCloudSeeded, setIsCloudSeeded] = useState(false);
  const [cloudScholarships, setCloudScholarships] = useState<FirestoreScholarshipDoc[]>([]);
  const [adminScholarships, setAdminScholarships] = useState<FirestoreScholarshipDoc[]>([]);

  const t = UI_TRANSLATIONS[lang];

  // Subscribe to Firebase Auth readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const adminOk = await checkIsAdminUser(currentUser);
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Check whether starter catalog has already been synced to Firestore
  useEffect(() => {
    let active = true;
    checkIsCatalogSeeded()
      .then((seeded) => {
        if (active) setIsCloudSeeded(seeded);
      })
      .catch(() => {
        // Fallback silently to local starter catalog if offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Real-time public listener so any admin change appears immediately for all students
  useEffect(() => {
    const unsubscribe = subscribeToPublicScholarships(
      (items) => {
        setCloudScholarships(items);
        if (items.length > 0) {
          checkIsCatalogSeeded()
            .then((seeded) => setIsCloudSeeded(seeded))
            .catch(() => {});
        }
      },
      (err) => {
        console.error('Public catalog listener error:', err);
      }
    );
    return unsubscribe;
  }, []);

  // Admin listener (gated on authReady && isAdmin) to manage both published & draft items
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setAdminScholarships([]);
      return;
    }
    const unsubscribe = subscribeToAdminScholarships(
      (items) => {
        setAdminScholarships(items);
        checkIsCatalogSeeded()
          .then((seeded) => setIsCloudSeeded(seeded))
          .catch(() => {});
      },
      (err) => {
        console.error('Admin catalog listener error:', err);
      }
    );
    return unsubscribe;
  }, [authReady, isAdmin]);

  // Apply HTML language, RTL direction, and persist preference
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Persist saved records
  useEffect(() => {
    persistSavedRecords(savedRecords);
  }, [savedRecords]);

  // Keep URL query synchronized like eduvesing.com/scholarships?category=scholarship
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('category', activeCategory);
      url.searchParams.set('lang', lang);
      if (selectedItemId) {
        url.searchParams.set('id', selectedItemId);
      } else {
        url.searchParams.delete('id');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted environments
    }
  }, [activeCategory, lang, selectedItemId]);

  // Effective public scholarship list: live Firestore once seeded, or starter fallback + cloud additions
  const activeScholarships = useMemo<FirestoreScholarshipDoc[]>(() => {
    if (isCloudSeeded) {
      return cloudScholarships;
    }
    if (cloudScholarships.length === 0) {
      return SCHOLARSHIPS.map((s) => ({ ...s, isPublished: true }));
    }
    const byId = new Map<string, FirestoreScholarshipDoc>();
    for (const starter of SCHOLARSHIPS) {
      byId.set(starter.id, { ...starter, isPublished: true });
    }
    for (const cloudItem of cloudScholarships) {
      byId.set(cloudItem.id, cloudItem);
    }
    return Array.from(byId.values());
  }, [isCloudSeeded, cloudScholarships]);

  // Effective list inside Admin panel (includes drafts when admin is authenticated)
  const adminManagedList = useMemo<FirestoreScholarshipDoc[]>(() => {
    if (isCloudSeeded) {
      return adminScholarships;
    }
    if (adminScholarships.length === 0) {
      return SCHOLARSHIPS.map((s) => ({ ...s, isPublished: true }));
    }
    const byId = new Map<string, FirestoreScholarshipDoc>();
    for (const starter of SCHOLARSHIPS) {
      byId.set(starter.id, { ...starter, isPublished: true });
    }
    for (const cloudItem of adminScholarships) {
      byId.set(cloudItem.id, cloudItem);
    }
    return Array.from(byId.values());
  }, [isCloudSeeded, adminScholarships]);

  const savedCount = Object.keys(savedRecords).length;

  const categoryCounts = useMemo(() => {
    return {
      all: activeScholarships.length,
      scholarship: activeScholarships.filter((s) => s.category === 'scholarship').length,
      fellowship: activeScholarships.filter((s) => s.category === 'fellowship').length,
      internship: activeScholarships.filter((s) => s.category === 'internship').length,
      exchange: activeScholarships.filter((s) => s.category === 'exchange').length,
      saved: savedCount,
    };
  }, [activeScholarships, savedCount]);

  const noIeltsTotalCount = useMemo(
    () =>
      activeScholarships.filter(
        (s) =>
          s.languagePolicy === 'No IELTS Required' ||
          s.languagePolicy === 'MOI Accepted'
      ).length,
    [activeScholarships]
  );

  const filteredScholarships = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = activeScholarships
      .map((rawItem) => ({
        raw: rawItem,
        localized: getLocalizedScholarship(rawItem, lang),
      }))
      .filter(({ raw, localized }) => {
        if (activeCategory === 'saved') {
          if (!savedRecords[raw.id]) return false;
        } else if (activeCategory !== 'all' && raw.category !== activeCategory) {
          return false;
        }

        if (selectedLevel !== 'all' && !raw.studyLevels.includes(selectedLevel)) {
          return false;
        }

        if (selectedFunding !== 'all' && raw.fundingType !== selectedFunding) {
          return false;
        }

        if (selectedRegion !== 'all' && raw.region !== selectedRegion) {
          return false;
        }

        if (selectedScope !== 'all') {
          const scopeMatch =
            raw.eligibilityScope === 'All African Countries' ||
            raw.eligibilityScope === selectedScope;
          if (!scopeMatch) return false;
        }

        if (
          noIeltsOnly &&
          raw.languagePolicy !== 'No IELTS Required' &&
          raw.languagePolicy !== 'MOI Accepted'
        ) {
          return false;
        }

        if (q) {
          const haystack = [
            raw.title,
            raw.provider,
            raw.hostCountry,
            raw.region,
            raw.summary,
            ...raw.fieldsOfStudy,
            ...raw.studyLevels,
            localized.title,
            localized.provider,
            localized.hostCountry,
            localized.summary,
            ...localized.fieldsOfStudy,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }

        return true;
      });

    return filtered
      .sort((a, b) => {
        if (sortBy === 'value') {
          return b.raw.annualValueUsd - a.raw.annualValueUsd;
        }
        if (sortBy === 'title') {
          return a.localized.title.localeCompare(b.localized.title, lang);
        }
        const daysA = getDaysRemaining(a.raw.deadlineDate);
        const daysB = getDaysRemaining(b.raw.deadlineDate);
        const scoreA = daysA < 0 ? 10000 + Math.abs(daysA) : daysA;
        const scoreB = daysB < 0 ? 10000 + Math.abs(daysB) : daysB;
        return scoreA - scoreB;
      })
      .map((entry) => entry.localized);
  }, [
    activeScholarships,
    lang,
    activeCategory,
    savedRecords,
    selectedLevel,
    selectedFunding,
    selectedRegion,
    selectedScope,
    noIeltsOnly,
    searchQuery,
    sortBy,
  ]);

  const localizedGuides = useMemo(
    () => STUDENT_GUIDES.map((g) => getLocalizedGuide(g, lang)),
    [lang]
  );

  const rawSelectedItem = useMemo(
    () => activeScholarships.find((s) => s.id === selectedItemId) ?? null,
    [activeScholarships, selectedItemId]
  );

  const localizedSelectedItem = useMemo(
    () => (rawSelectedItem ? getLocalizedScholarship(rawSelectedItem, lang) : null),
    [rawSelectedItem, lang]
  );

  const selectedGuide = useMemo(
    () => localizedGuides.find((g) => g.id === selectedGuideId) ?? null,
    [localizedGuides, selectedGuideId]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedLevel !== 'all' ||
    selectedFunding !== 'all' ||
    selectedRegion !== 'all' ||
    selectedScope !== 'all' ||
    noIeltsOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedLevel('all');
    setSelectedFunding('all');
    setSelectedRegion('all');
    setSelectedScope('all');
    setNoIeltsOnly(false);
  };

  const handleToggleSave = (id: string) => {
    setSavedRecords((prev) => {
      if (prev[id]) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: createInitialRecord(id) };
    });
  };

  const handleUpdateStatus = (id: string, status: ApplicationStatus) => {
    setSavedRecords((prev) => {
      const existing = prev[id] ?? createInitialRecord(id);
      return { ...prev, [id]: { ...existing, status } };
    });
  };

  const handleToggleDoc = (id: string, docKey: string) => {
    setSavedRecords((prev) => {
      const existing = prev[id] ?? createInitialRecord(id);
      const exists = existing.checkedDocs.includes(docKey);
      const checkedDocs = exists
        ? existing.checkedDocs.filter((d) => d !== docKey)
        : [...existing.checkedDocs, docKey];
      return { ...prev, [id]: { ...existing, checkedDocs } };
    });
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setSavedRecords((prev) => {
      const existing = prev[id] ?? createInitialRecord(id);
      return { ...prev, [id]: { ...existing, notes } };
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavCategory = (cat: CategoryTab) => {
    setActiveCategory(cat);
    setMobileMenuOpen(false);
    scrollToSection('directory');
  };

  const handleApplyMatcher = (criteria: MatcherCriteria) => {
    setActiveCategory('all');
    setSelectedLevel(criteria.level);
    setSelectedScope(criteria.scope);
    setNoIeltsOnly(criteria.noIeltsOnly);
    setSelectedRegion(criteria.region);
    setIsMatcherOpen(false);
    scrollToSection('directory');
  };

  const handleSignInGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google sign-in failed:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            dir="ltr"
            onClick={(e) => {
              e.preventDefault();
              setActiveCategory('scholarship');
              resetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Afri<span className="text-[#065F46]">Scholar</span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => handleNavCategory('scholarship')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'scholarship' ? 'text-[#065F46] font-semibold' : ''
              }`}
            >
              {t.nav.scholarships}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('fellowship')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'fellowship' ? 'text-[#065F46] font-semibold' : ''
              }`}
            >
              {t.nav.fellowships}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('internship')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'internship' ? 'text-[#065F46] font-semibold' : ''
              }`}
            >
              {t.nav.internships}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('exchange')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'exchange' ? 'text-[#065F46] font-semibold' : ''
              }`}
            >
              {t.nav.exchanges}
            </button>
            <a
              href="#guides"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.guides}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMatcherOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.eligibilityMatcher}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t.nav.toggleMenu}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {(
              [
                ['scholarship', t.nav.scholarships],
                ['fellowship', t.nav.fellowships],
                ['internship', t.nav.internships],
                ['exchange', t.nav.exchanges],
                ['saved', `${t.nav.savedList} (${savedCount})`],
              ] as Array<[CategoryTab, string]>
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleNavCategory(cat)}
                className="block w-full text-start px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                {label}
              </button>
            ))}
            <a
              href="#guides"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-start px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {t.nav.applicationGuides}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsMatcherOpen(true);
              }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#065F46] rounded-lg cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.eligibilityMatcher}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
              <span>{t.admin.buttonLabel}</span>
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Hero Workspace Bar with Language Switcher & Admin Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
                <span className="text-[#065F46] font-semibold">
                  {t.hero.intake}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.nationalities}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.verifiedPortals}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
                  role="group"
                  aria-label={t.hero.languageLabel}
                >
                  <Globe
                    className="w-3.5 h-3.5 text-slate-500 ms-2 me-1 shrink-0"
                    aria-hidden="true"
                  />
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const isActive = lang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLang(opt.code)}
                        aria-pressed={isActive}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.nativeLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsAdminOpen(true)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                  <span>{t.admin.buttonLabel}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <h1 className="text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.14] tracking-tight text-slate-900 text-balance">
                  {t.hero.title}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                {/* Hero Integrated Search Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    scrollToSection('directory');
                  }}
                  className="mt-7 flex flex-col sm:flex-row gap-3 max-w-2xl"
                >
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.hero.searchPlaceholder}
                      aria-label={t.hero.searchAria}
                      className="w-full min-h-[46px] ps-10 pe-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#065F46]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.hero.exploreButton}</span>
                    <ArrowRight
                      className="w-4 h-4 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </button>
                </form>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('scholarship');
                      setNoIeltsOnly(true);
                      scrollToSection('directory');
                    }}
                    className="font-medium text-[#065F46] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {t.hero.noIeltsQuickFilter} ({noIeltsTotalCount})
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('saved');
                      scrollToSection('directory');
                    }}
                    className="font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
                  >
                    {t.hero.openSavedTracker} ({savedCount})
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <ScholarshipImage
                    src={CAMPUS_IMAGES.hero}
                    alt={t.hero.title}
                    fallbackLabel="AfriScholar"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                    <div className="text-xs font-medium text-white/80">
                      {t.hero.featuredPathways}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold leading-snug">
                      {t.hero.featuredList}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative Strip below hero split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900">
                  {activeScholarships.length}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {t.hero.metrics.programs}
                </div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900">
                  100%
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {t.hero.metrics.coverage}
                </div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900">
                  54
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {t.hero.metrics.countries}
                </div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#065F46]">
                  {noIeltsTotalCount}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {t.hero.metrics.noIelts}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Destination Region Spotlight Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {t.regions.heading}
              </h2>
              <p className="text-sm text-slate-600">{t.regions.subheading}</p>
            </div>
            {selectedRegion !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedRegion('all')}
                className="text-xs font-semibold text-[#065F46] hover:underline cursor-pointer"
              >
                {t.regions.showAll}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REGION_SPOTLIGHT_META.map((spot) => {
              const isSelected = selectedRegion === spot.region;
              const copy = t.regions.cards[spot.region];
              return (
                <button
                  key={spot.region}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(isSelected ? 'all' : spot.region);
                    setActiveCategory('all');
                    scrollToSection('directory');
                  }}
                  className={`group relative text-start rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#065F46] ring-2 ring-[#065F46]/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                    <ScholarshipImage
                      src={spot.image}
                      alt={copy.title}
                      fallbackLabel={copy.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 text-white">
                    <div className="text-base font-bold leading-snug">
                      {copy.title}
                    </div>
                    <div className="mt-0.5 text-xs text-white/85 line-clamp-1">
                      {copy.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main EduVest-Style Opportunity Directory */}
        <section
          id="directory"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4 scroll-mt-6"
        >
          {/* Category Segmented Tabs + Sort Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div
              role="tablist"
              aria-label={t.nav.scholarships}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
            >
              {(
                [
                  ['scholarship', `${t.directory.tabs.scholarship} (${categoryCounts.scholarship})`],
                  ['all', `${t.directory.tabs.all} (${categoryCounts.all})`],
                  ['fellowship', `${t.directory.tabs.fellowship} (${categoryCounts.fellowship})`],
                  ['internship', `${t.directory.tabs.internship} (${categoryCounts.internship})`],
                  ['exchange', `${t.directory.tabs.exchange} (${categoryCounts.exchange})`],
                  ['saved', `${t.directory.tabs.saved} (${categoryCounts.saved})`],
                ] as Array<[CategoryTab, string]>
              ).map(([tab, label]) => {
                const active = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab)}
                    className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'saved' && (
                      <Bookmark
                        className="w-3.5 h-3.5 text-[#065F46]"
                        fill={active ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    )}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="sort-select"
                className="text-xs font-medium text-slate-500 whitespace-nowrap"
              >
                {t.directory.sortLabel}
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[38px] px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#065F46]"
              >
                <option value="deadline">{t.directory.sortOptions.deadline}</option>
                <option value="value">{t.directory.sortOptions.value}</option>
                <option value="title">{t.directory.sortOptions.title}</option>
              </select>
            </div>
          </div>

          {/* Multi-Dimensional Filter Controls */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.directory.filters.keywordPlaceholder}
                aria-label={t.directory.filters.keywordAria}
                className="w-full min-h-[40px] ps-9 pe-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#065F46]"
              />
            </div>

            <select
              aria-label={t.directory.filters.allLevels}
              value={selectedLevel}
              onChange={(e) =>
                setSelectedLevel(e.target.value as StudyLevel | 'all')
              }
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#065F46]"
            >
              <option value="all">{t.directory.filters.allLevels}</option>
              <option value="Bachelor">{t.enums.studyLevel.Bachelor}</option>
              <option value="Master">{t.enums.studyLevel.Master}</option>
              <option value="PhD">{t.enums.studyLevel.PhD}</option>
              <option value="Professional">{t.enums.studyLevel.Professional}</option>
            </select>

            <select
              aria-label={t.directory.filters.allFunding}
              value={selectedFunding}
              onChange={(e) =>
                setSelectedFunding(e.target.value as FundingType | 'all')
              }
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#065F46]"
            >
              <option value="all">{t.directory.filters.allFunding}</option>
              <option value="Fully Funded">{t.enums.funding['Fully Funded']}</option>
              <option value="Tuition + Stipend">
                {t.enums.funding['Tuition + Stipend']}
              </option>
              <option value="Partial Funding">
                {t.enums.funding['Partial Funding']}
              </option>
            </select>

            <select
              aria-label={t.directory.filters.allRegions}
              value={selectedRegion}
              onChange={(e) =>
                setSelectedRegion(e.target.value as DestinationRegion | 'all')
              }
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#065F46]"
            >
              <option value="all">{t.directory.filters.allRegions}</option>
              <option value="Europe">{t.enums.region.Europe}</option>
              <option value="United Kingdom">{t.enums.region['United Kingdom']}</option>
              <option value="North America">{t.enums.region['North America']}</option>
              <option value="Asia">{t.enums.region.Asia}</option>
              <option value="Intra-Africa">{t.enums.region['Intra-Africa']}</option>
              <option value="Oceania">{t.enums.region.Oceania}</option>
            </select>

            <select
              aria-label={t.directory.filters.allScopes}
              value={selectedScope}
              onChange={(e) =>
                setSelectedScope(
                  e.target.value as AfricanEligibilityScope | 'all'
                )
              }
              className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#065F46]"
            >
              <option value="all">{t.directory.filters.allScopes}</option>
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

            <button
              type="button"
              aria-pressed={noIeltsOnly}
              onClick={() => setNoIeltsOnly((prev) => !prev)}
              className={`min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                noIeltsOnly
                  ? 'bg-[#065F46] border-[#065F46] text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.directory.filters.noIeltsButton}
            </button>
          </div>

          {/* Results Summary & Reset */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              {t.directory.filters.showingPrefix}{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {filteredScholarships.length}
              </span>{' '}
              {filteredScholarships.length === 1
                ? t.directory.filters.opportunitySingular
                : t.directory.filters.opportunityPlural}
              {activeCategory === 'saved'
                ? ` ${t.directory.filters.inSavedList}`
                : ''}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-[#065F46] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.directory.filters.resetFilters}</span>
              </button>
            )}
          </div>

          {/* Opportunity Cards Grid or Clean Empty States */}
          {filteredScholarships.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScholarships.map((item) => (
                <ScholarshipCard
                  key={item.id}
                  item={item}
                  savedRecord={savedRecords[item.id]}
                  t={t}
                  onSelect={(selected) => setSelectedItemId(selected.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          ) : activeCategory === 'saved' && savedCount === 0 ? (
            <div className="mt-8 p-10 rounded-xl bg-white border border-slate-200 text-center max-w-xl mx-auto">
              <Bookmark
                className="w-8 h-8 text-slate-400 mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="text-base font-bold text-slate-900">
                {t.directory.emptySavedTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {t.directory.emptySavedDesc}
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('scholarship')}
                className="mt-5 inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
              >
                {t.directory.browseScholarships}
              </button>
            </div>
          ) : (
            <div className="mt-8 p-10 rounded-xl bg-white border border-slate-200 text-center max-w-xl mx-auto">
              <h3 className="text-base font-bold text-slate-900">
                {t.directory.emptyFilterTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {t.directory.emptyFilterDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setActiveCategory('all');
                }}
                className="mt-5 inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
              >
                {t.directory.resetAndShowAll}
              </button>
            </div>
          )}
        </section>

        {/* Practical Application Guides for African Students */}
        <section
          id="guides"
          className="bg-white border-t border-slate-200 py-14 scroll-mt-6"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {t.guides.heading}
                </h2>
                <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                  {t.guides.subheading}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMatcherOpen(true)}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.guides.runMatcher}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {localizedGuides.map((guide) => (
                <article
                  key={guide.id}
                  className="flex flex-col justify-between p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-[#065F46] font-semibold">
                        {guide.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.readTime}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">
                      {guide.index}. {guide.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {guide.templateSnippet
                        ? t.guides.includesTemplate
                        : t.guides.includesChecklist}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedGuideId(guide.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#065F46] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.guides.readGuide}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div
              dir="ltr"
              className="text-lg font-extrabold tracking-tight text-slate-900 inline-block"
            >
              Afri<span className="text-[#065F46]">Scholar</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 max-w-md">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
              <button
                type="button"
                onClick={() => handleNavCategory('scholarship')}
                className="hover:text-slate-900 cursor-pointer"
              >
                {t.nav.scholarships}
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('fellowship')}
                className="hover:text-slate-900 cursor-pointer"
              >
                {t.nav.fellowships}
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('internship')}
                className="hover:text-slate-900 cursor-pointer"
              >
                {t.nav.internships}
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('exchange')}
                className="hover:text-slate-900 cursor-pointer"
              >
                {t.nav.exchanges}
              </button>
              <a href="#guides" className="hover:text-slate-900">
                {t.nav.guides}
              </a>
              <button
                type="button"
                onClick={() => setIsAdminOpen(true)}
                className="font-semibold text-[#065F46] hover:underline cursor-pointer"
              >
                {t.admin.buttonLabel}
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>{t.hero.languageLabel}:</span>
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer ${
                    lang === opt.code
                      ? 'font-semibold text-[#065F46] underline underline-offset-4'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-Over Scholarship Detail Drawer */}
      <ScholarshipDetailDrawer
        item={localizedSelectedItem}
        canonicalDocs={rawSelectedItem?.requiredDocuments ?? []}
        savedRecord={
          localizedSelectedItem ? savedRecords[localizedSelectedItem.id] : undefined
        }
        t={t}
        onClose={() => setSelectedItemId(null)}
        onToggleSave={handleToggleSave}
        onUpdateStatus={handleUpdateStatus}
        onToggleDoc={handleToggleDoc}
        onUpdateNotes={handleUpdateNotes}
      />

      {/* Interactive Eligibility Matcher Modal */}
      <EligibilityMatcherModal
        isOpen={isMatcherOpen}
        scholarships={activeScholarships}
        t={t}
        onClose={() => setIsMatcherOpen(false)}
        onApplyMatches={handleApplyMatcher}
      />

      {/* Application Readiness Guide Modal */}
      <GuideModal
        guide={selectedGuide}
        t={t}
        onClose={() => setSelectedGuideId(null)}
      />

      {/* Live Admin Scholarship Management Portal */}
      <AdminManagerModal
        isOpen={isAdminOpen}
        user={user}
        isAdmin={isAdmin}
        isCloudSeeded={isCloudSeeded}
        scholarships={adminManagedList}
        t={t}
        onClose={() => setIsAdminOpen(false)}
        onSignInGoogle={handleSignInGoogle}
        onSignOut={handleSignOut}
      />
    </div>
  );
}
