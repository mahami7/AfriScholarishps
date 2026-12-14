import {
  AfricanEligibilityScope,
  ApplicationStatus,
  DestinationRegion,
  FundingType,
  LanguagePolicy,
  OpportunityCategory,
  StudyLevel,
} from '../types/scholarship';

export type LanguageCode = 'en' | 'fr' | 'ar';

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  label: string;
  nativeLabel: string;
}> = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
];

export interface UIStrings {
  nav: {
    scholarships: string;
    fellowships: string;
    internships: string;
    exchanges: string;
    guides: string;
    eligibilityMatcher: string;
    savedList: string;
    applicationGuides: string;
    toggleMenu: string;
  };
  hero: {
    intake: string;
    nationalities: string;
    verifiedPortals: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    exploreButton: string;
    noIeltsQuickFilter: string;
    openSavedTracker: string;
    featuredPathways: string;
    featuredList: string;
    languageLabel: string;
    metrics: {
      programs: string;
      coverage: string;
      countries: string;
      noIelts: string;
    };
  };
  regions: {
    heading: string;
    subheading: string;
    showAll: string;
    cards: Record<
      'Europe' | 'United Kingdom' | 'Intra-Africa' | 'Asia',
      { title: string; subtitle: string }
    >;
  };
  directory: {
    tabs: {
      scholarship: string;
      all: string;
      fellowship: string;
      internship: string;
      exchange: string;
      saved: string;
    };
    sortLabel: string;
    sortOptions: {
      deadline: string;
      value: string;
      title: string;
    };
    filters: {
      keywordPlaceholder: string;
      keywordAria: string;
      allLevels: string;
      allFunding: string;
      allRegions: string;
      allScopes: string;
      noIeltsButton: string;
      resetFilters: string;
      showingPrefix: string;
      opportunitySingular: string;
      opportunityPlural: string;
      inSavedList: string;
    };
    emptySavedTitle: string;
    emptySavedDesc: string;
    browseScholarships: string;
    emptyFilterTitle: string;
    emptyFilterDesc: string;
    resetAndShowAll: string;
  };
  card: {
    awardStipend: string;
    deadline: string;
    closesToday: string;
    closesInDays: (days: number) => string;
    nextCycle: string;
    docsReadyCount: (done: number, total: number) => string;
    viewFullGuide: string;
    save: string;
    saved: string;
  };
  drawer: {
    copyLink: string;
    linkCopied: string;
    closeGuide: string;
    offeredBy: string;
    financialValue: string;
    deadline: string;
    languageLabel: string;
    targetRegion: string;
    trackerTitle: string;
    trackerSubtitle: string;
    checklistTitle: string;
    docsProgress: (done: number, total: number) => string;
    notesLabel: string;
    notesPlaceholder: string;
    sectionBenefits: string;
    sectionEligibility: string;
    eligibleFields: string;
    sectionSteps: string;
    footerNote: string;
    officialPortal: string;
  };
  matcher: {
    title: string;
    subtitle: string;
    close: string;
    levelLabel: string;
    scopeLabel: string;
    regionLabel: string;
    noIeltsTitle: string;
    noIeltsDesc: string;
    programMatchSingular: string;
    programMatchPlural: string;
    yourProfile: string;
    showMatches: string;
    levelOptions: Record<StudyLevel | 'all', string>;
    scopeOptions: Record<'all' | 'Sub-Saharan Africa' | 'Commonwealth Africa' | 'AU Member States', string>;
    regionOptions: Record<DestinationRegion | 'all', string>;
  };
  guides: {
    heading: string;
    subheading: string;
    runMatcher: string;
    includesTemplate: string;
    includesChecklist: string;
    readGuide: string;
    actionChecklist: string;
    templateHeader: string;
    copyTemplate: string;
    copied: string;
    closeGuide: string;
  };
  footer: {
    disclaimer: string;
  };
  admin: {
    buttonLabel: string;
    portalTitle: string;
    portalSubtitle: string;
    signInTitle: string;
    signInDesc: string;
    signInGoogle: string;
    signOut: string;
    notAdminTitle: string;
    notAdminDesc: string;
    signedInAs: string;
    tabManage: string;
    tabAdd: string;
    tabEdit: string;
    syncBannerTitle: string;
    syncBannerDesc: string;
    syncButton: string;
    syncing: string;
    searchPlaceholder: string;
    published: string;
    draft: string;
    edit: string;
    delete: string;
    confirmDelete: string;
    cancel: string;
    form: {
      title: string;
      provider: string;
      category: string;
      hostCountry: string;
      region: string;
      coverPreset: string;
      studyLevels: string;
      fundingType: string;
      stipendDisplay: string;
      annualValueUsd: string;
      deadlineDate: string;
      deadlineLabel: string;
      eligibilityScope: string;
      languagePolicy: string;
      officialUrl: string;
      fieldsOfStudy: string;
      summary: string;
      benefits: string;
      eligibilityCriteria: string;
      requiredDocuments: string;
      applicationSteps: string;
      publishImmediately: string;
      saveNew: string;
      saveChanges: string;
      saving: string;
      resetForm: string;
    };
    feedbackSaved: string;
    feedbackDeleted: string;
    feedbackSynced: string;
    feedbackError: string;
    close: string;
  };
  enums: {
    category: Record<OpportunityCategory, string>;
    funding: Record<FundingType, string>;
    languagePolicy: Record<LanguagePolicy, string>;
    region: Record<DestinationRegion, string>;
    studyLevel: Record<StudyLevel, string>;
    scope: Record<AfricanEligibilityScope, string>;
    status: Record<ApplicationStatus, string>;
  };
}

export const UI_TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: {
    nav: {
      scholarships: 'Scholarships',
      fellowships: 'Fellowships',
      internships: 'Internships',
      exchanges: 'Exchanges',
      guides: 'Guides',
      eligibilityMatcher: 'Eligibility Matcher',
      savedList: 'Saved List',
      applicationGuides: 'Application Guides',
      toggleMenu: 'Toggle navigation menu',
    },
    hero: {
      intake: '2027 / 2028 Academic Cycle',
      nationalities: '54 African Nationalities',
      verifiedPortals: 'Verified Direct Portals',
      title: 'Global Scholarships & Fellowships for African Students',
      subtitle:
        'Browse fully funded Bachelor’s, Master’s, PhD, and leadership opportunities across Europe, the UK, North America, Asia, and Africa—with step-by-step requirements and document checklists.',
      searchPlaceholder: "Search Germany, Chevening, Master's, Engineering...",
      searchAria: 'Search scholarships by country, university, or field',
      exploreButton: 'Explore Directory',
      noIeltsQuickFilter: 'Filter: No IELTS / MOI Accepted',
      openSavedTracker: 'Open My Saved Tracker',
      featuredPathways: 'Featured Pathways',
      featuredList:
        'Mastercard Foundation · DAAD EPOS · Chevening · Erasmus Mundus · Pan African University',
      languageLabel: 'Language',
      metrics: {
        programs: 'Verified Global & Pan-African Programs',
        coverage: 'Tuition & Monthly Stipend Focus',
        countries: 'African Countries Represented',
        noIelts: 'No-IELTS or MOI-Friendly Tracks',
      },
    },
    regions: {
      heading: 'Browse by Study Destination',
      subheading:
        'Select a region to filter active scholarships and fellowships immediately.',
      showAll: 'Show All Regions',
      cards: {
        Europe: {
          title: 'Europe & Schengen',
          subtitle: 'DAAD Germany, Erasmus Mundus & France Eiffel',
        },
        'United Kingdom': {
          title: 'United Kingdom',
          subtitle: 'Chevening, Commonwealth Shared & Ashinaga',
        },
        'Intra-Africa': {
          title: 'Intra-Africa Hubs',
          subtitle: 'Mastercard Foundation, Pan African Univ & AfDB',
        },
        Asia: {
          title: 'Asia & Innovation',
          subtitle: 'MEXT Japan & Global Korea Scholarship (GKS)',
        },
      },
    },
    directory: {
      tabs: {
        scholarship: 'Scholarships',
        all: 'All',
        fellowship: 'Fellowships',
        internship: 'Internships',
        exchange: 'Exchanges',
        saved: 'Saved',
      },
      sortLabel: 'Sort by',
      sortOptions: {
        deadline: 'Closing Soonest',
        value: 'Highest Annual Value',
        title: 'Program Name (A–Z)',
      },
      filters: {
        keywordPlaceholder: 'Keyword or country...',
        keywordAria: 'Filter opportunities by keyword',
        allLevels: 'All Degree Levels',
        allFunding: 'All Funding Types',
        allRegions: 'All Destinations',
        allScopes: 'All African Scopes',
        noIeltsButton: 'No IELTS / MOI Only',
        resetFilters: 'Reset Filters',
        showingPrefix: 'Showing',
        opportunitySingular: 'opportunity',
        opportunityPlural: 'opportunities',
        inSavedList: 'in your saved list',
      },
      emptySavedTitle: 'Your saved tracker is empty',
      emptySavedDesc:
        'Bookmark scholarships, fellowships, or internships to track document checklists and application status in one place.',
      browseScholarships: 'Browse Scholarships',
      emptyFilterTitle: 'No opportunities match those filters',
      emptyFilterDesc:
        'Try clearing one of your region or language filters, or switch back to All Categories.',
      resetAndShowAll: 'Reset Filters & Show All',
    },
    card: {
      awardStipend: 'Award & Stipend',
      deadline: 'Deadline',
      closesToday: 'Closes Today',
      closesInDays: (days) => `Closes in ${days}d`,
      nextCycle: 'Next Cycle Expected',
      docsReadyCount: (done, total) => `${done}/${total} docs`,
      viewFullGuide: 'View Full Guide',
      save: 'Save',
      saved: 'Saved',
    },
    drawer: {
      copyLink: 'Copy Link',
      linkCopied: 'Link Copied',
      closeGuide: 'Close scholarship guide',
      offeredBy: 'Offered by',
      financialValue: 'Financial Value',
      deadline: 'Deadline',
      languageLabel: 'English / Language',
      targetRegion: 'Target Region',
      trackerTitle: 'Personal Application Tracker',
      trackerSubtitle:
        'Tick off documents as you gather them — saved automatically in your browser.',
      checklistTitle: 'Required Documents Checklist',
      docsProgress: (done, total) => `${done} of ${total} ready`,
      notesLabel: 'Personal Notes (e.g., referee contact, university choices)',
      notesPlaceholder: 'Write reminder notes for your application...',
      sectionBenefits: '01. Financial Coverage & Benefits',
      sectionEligibility: '02. Eligibility Criteria for African Applicants',
      eligibleFields: 'Eligible Fields:',
      sectionSteps: '03. Step-by-Step Application Process',
      footerNote:
        'Verify final deadlines on the official provider portal before submitting.',
      officialPortal: 'Official Application Portal',
    },
    matcher: {
      title: 'African Student Eligibility Matcher',
      subtitle:
        'Filter verified 2027/2028 scholarships by degree, nationality scope, and IELTS waiver.',
      close: 'Close matcher',
      levelLabel: 'Target Study or Career Level',
      scopeLabel: 'African Nationality / Regional Eligibility',
      regionLabel: 'Preferred Study Destination',
      noIeltsTitle: 'No IELTS / MOI Letter Accepted',
      noIeltsDesc:
        'Prioritize scholarships that waive paid IELTS tests or accept an English Medium of Instruction letter.',
      programMatchSingular: 'program matches',
      programMatchPlural: 'programs match',
      yourProfile: 'your profile',
      showMatches: 'Show Matches',
      levelOptions: {
        all: 'Any Degree Level',
        Bachelor: "Bachelor's (Undergraduate)",
        Master: "Master's (Postgraduate)",
        PhD: 'PhD / Doctoral Research',
        Postdoc: 'Postdoctoral Research',
        Professional: 'Early-Career / Executive',
      },
      scopeOptions: {
        all: 'Any African Nationality',
        'Sub-Saharan Africa': 'Sub-Saharan Africa',
        'Commonwealth Africa': 'Commonwealth Africa (NG, GH, KE, ZA, UG...)',
        'AU Member States': 'African Union Member States',
      },
      regionOptions: {
        all: 'Worldwide (All Regions)',
        Europe: 'Europe & Schengen',
        'United Kingdom': 'United Kingdom',
        'North America': 'North America (USA / Canada)',
        Asia: 'Asia (Japan / South Korea)',
        'Intra-Africa': 'Within Africa (Pan-African)',
        Oceania: 'Australia',
      },
    },
    guides: {
      heading: 'Application Readiness Guides',
      subheading:
        'Practical step-by-step playbooks covering IELTS waivers, leadership essays, transcript legalization, and student visa financial letters for African applicants.',
      runMatcher: 'Run Eligibility Matcher',
      includesTemplate: 'Includes copyable registrar template',
      includesChecklist: 'Includes action checklist',
      readGuide: 'Read Guide',
      actionChecklist: 'Action Checklist',
      templateHeader: 'Ready-to-Use Registrar Letter Template',
      copyTemplate: 'Copy Template',
      copied: 'Copied',
      closeGuide: 'Close guide',
    },
    footer: {
      disclaimer:
        'Curated scholarship, fellowship, internship, and exchange directory built for students across Africa. All programs link directly to official university and government portals with zero application fees.',
    },
    admin: {
      buttonLabel: 'Manage Scholarships',
      portalTitle: 'Scholarship Management Portal',
      portalSubtitle: 'Add, edit, or delete opportunities — changes publish live for all students.',
      signInTitle: 'Administrator Sign In',
      signInDesc:
        'Sign in with your authorized administrator Google account to add, edit, or remove scholarships in real time.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      notAdminTitle: 'Administrator Access Required',
      notAdminDesc:
        'Your signed-in account does not have admin publishing rights for this directory.',
      signedInAs: 'Signed in as',
      tabManage: 'Manage Listings',
      tabAdd: 'Add New Scholarship',
      tabEdit: 'Edit Scholarship',
      syncBannerTitle: 'Starter Catalog Ready for Cloud Sync',
      syncBannerDesc:
        'Sync the 16 curated starter scholarships to your live database, or simply add or delete any item below.',
      syncButton: 'Sync Starter Catalog',
      syncing: 'Syncing...',
      searchPlaceholder: 'Filter listings by title or country...',
      published: 'Published',
      draft: 'Draft',
      edit: 'Edit',
      delete: 'Delete',
      confirmDelete: 'Confirm Delete',
      cancel: 'Cancel',
      form: {
        title: 'Scholarship Title',
        provider: 'Provider / Organization',
        category: 'Category',
        hostCountry: 'Host Country',
        region: 'Destination Region',
        coverPreset: 'Campus Cover Image',
        studyLevels: 'Target Study Levels',
        fundingType: 'Funding Type',
        stipendDisplay: 'Award / Monthly Stipend Display',
        annualValueUsd: 'Estimated Annual Value (USD)',
        deadlineDate: 'Application Deadline (YYYY-MM-DD)',
        deadlineLabel: 'Deadline Display Label',
        eligibilityScope: 'African Eligibility Scope',
        languagePolicy: 'English / Language Requirement',
        officialUrl: 'Official Application URL',
        fieldsOfStudy: 'Eligible Fields (comma-separated)',
        summary: 'Short Summary',
        benefits: 'Financial Benefits (one per line)',
        eligibilityCriteria: 'Eligibility Criteria (one per line)',
        requiredDocuments: 'Required Documents (one per line)',
        applicationSteps: 'Application Steps (one per line)',
        publishImmediately: 'Published (visible to all students immediately)',
        saveNew: 'Publish Scholarship',
        saveChanges: 'Save Changes',
        saving: 'Saving...',
        resetForm: 'Clear Form',
      },
      feedbackSaved: 'Scholarship published live to all students.',
      feedbackDeleted: 'Scholarship removed from the live directory.',
      feedbackSynced: 'Starter catalog synced to cloud database.',
      feedbackError: 'Unable to save changes. Please verify your admin account and fields.',
      close: 'Close admin portal',
    },
    enums: {
      category: {
        scholarship: 'Scholarship',
        fellowship: 'Fellowship',
        internship: 'Internship',
        exchange: 'Exchange',
      },
      funding: {
        'Fully Funded': 'Fully Funded',
        'Tuition + Stipend': 'Tuition + Stipend',
        'Partial Funding': 'Partial Funding',
      },
      languagePolicy: {
        'No IELTS Required': 'No IELTS Required',
        'MOI Accepted': 'MOI Accepted',
        'IELTS / TOEFL Required': 'IELTS / TOEFL Required',
        'French or English': 'French or English',
      },
      region: {
        Europe: 'Europe',
        'United Kingdom': 'United Kingdom',
        'North America': 'North America',
        Asia: 'Asia',
        'Intra-Africa': 'Intra-Africa',
        Oceania: 'Australia',
      },
      studyLevel: {
        Bachelor: "Bachelor's",
        Master: "Master's",
        PhD: 'PhD',
        Postdoc: 'Postdoc',
        Professional: 'Professional',
      },
      scope: {
        'All African Countries': 'All 54 African Countries',
        'Sub-Saharan Africa': 'Sub-Saharan Africa',
        'Commonwealth Africa': 'Commonwealth Africa',
        'AU Member States': 'AU Member States',
        'Francophone Africa': 'Francophone Africa',
      },
      status: {
        Interested: 'Interested',
        Preparing: 'Preparing',
        Submitted: 'Submitted',
      },
    },
  },

  fr: {
    nav: {
      scholarships: 'Bourses',
      fellowships: 'Fellowships',
      internships: 'Stages',
      exchanges: 'Échanges',
      guides: 'Guides',
      eligibilityMatcher: 'Test d’éligibilité',
      savedList: 'Favoris',
      applicationGuides: 'Guides de candidature',
      toggleMenu: 'Ouvrir le menu de navigation',
    },
    hero: {
      intake: 'Rentrée académique 2027 / 2028',
      nationalities: '54 pays africains',
      verifiedPortals: 'Portails officiels vérifiés',
      title: 'Bourses et programmes mondiaux pour les étudiants africains',
      subtitle:
        'Explorez des bourses entièrement financées en Licence, Master, Doctorat et leadership en Europe, au Royaume-Uni, en Amérique du Nord, en Asie et en Afrique—avec critères détaillés et listes de documents.',
      searchPlaceholder: 'Rechercher Allemagne, Chevening, Master, Ingénierie...',
      searchAria: 'Rechercher une bourse par pays, université ou domaine',
      exploreButton: 'Explorer le répertoire',
      noIeltsQuickFilter: 'Filtre : Sans IELTS / Attestation acceptée',
      openSavedTracker: 'Ouvrir mes candidatures sauvegardées',
      featuredPathways: 'Programmes phares',
      featuredList:
        'Mastercard Foundation · DAAD EPOS · Chevening · Erasmus Mundus · Université Panafricaine',
      languageLabel: 'Langue',
      metrics: {
        programs: 'Programmes internationaux et panafricains vérifiés',
        coverage: 'Frais de scolarité et allocation mensuelle',
        countries: 'Pays africains éligibles',
        noIelts: 'Bourses sans IELTS ou sur attestation d’études',
      },
    },
    regions: {
      heading: 'Explorer par destination d’études',
      subheading:
        'Sélectionnez une région pour filtrer immédiatement les bourses actives.',
      showAll: 'Toutes les régions',
      cards: {
        Europe: {
          title: 'Europe & Espace Schengen',
          subtitle: 'DAAD Allemagne, Erasmus Mundus & France Eiffel',
        },
        'United Kingdom': {
          title: 'Royaume-Uni',
          subtitle: 'Chevening, Commonwealth Shared & Ashinaga',
        },
        'Intra-Africa': {
          title: 'Pôles en Afrique',
          subtitle: 'Mastercard Foundation, Univ. Panafricaine & BAD',
        },
        Asia: {
          title: 'Asie & Innovation',
          subtitle: 'Bourse MEXT Japon & Global Korea (GKS)',
        },
      },
    },
    directory: {
      tabs: {
        scholarship: 'Bourses',
        all: 'Tout',
        fellowship: 'Fellowships',
        internship: 'Stages',
        exchange: 'Échanges',
        saved: 'Favoris',
      },
      sortLabel: 'Trier par',
      sortOptions: {
        deadline: 'Date limite proche',
        value: 'Montant annuel le plus élevé',
        title: 'Nom du programme (A–Z)',
      },
      filters: {
        keywordPlaceholder: 'Mot-clé ou pays...',
        keywordAria: 'Filtrer par mot-clé',
        allLevels: 'Tous les niveaux',
        allFunding: 'Tous financements',
        allRegions: 'Toutes destinations',
        allScopes: 'Toute l’Afrique',
        noIeltsButton: 'Sans IELTS / Attestation',
        resetFilters: 'Réinitialiser',
        showingPrefix: 'Affichage de',
        opportunitySingular: 'opportunité',
        opportunityPlural: 'opportunités',
        inSavedList: 'dans vos favoris',
      },
      emptySavedTitle: 'Votre liste de suivi est vide',
      emptySavedDesc:
        'Enregistrez des bourses, stages ou fellowships pour suivre vos documents requis et l’avancement de vos candidatures.',
      browseScholarships: 'Parcourir les bourses',
      emptyFilterTitle: 'Aucune opportunité ne correspond à ces filtres',
      emptyFilterDesc:
        'Essayez de retirer un filtre de région ou de langue, ou revenez à toutes les catégories.',
      resetAndShowAll: 'Réinitialiser et tout afficher',
    },
    card: {
      awardStipend: 'Allocation & Bourse',
      deadline: 'Date limite',
      closesToday: 'Clôture aujourd’hui',
      closesInDays: (days) => `Expire dans ${days} j`,
      nextCycle: 'Prochain cycle prévu',
      docsReadyCount: (done, total) => `${done}/${total} docs`,
      viewFullGuide: 'Voir le guide',
      save: 'Sauver',
      saved: 'Sauvé',
    },
    drawer: {
      copyLink: 'Copier le lien',
      linkCopied: 'Lien copié',
      closeGuide: 'Fermer la fiche',
      offeredBy: 'Proposé par',
      financialValue: 'Montant financier',
      deadline: 'Date limite',
      languageLabel: 'Langue requise',
      targetRegion: 'Région cible',
      trackerTitle: 'Suivi personnel de candidature',
      trackerSubtitle:
        'Cochez vos pièces justificatives au fur et à mesure — enregistré localement dans votre navigateur.',
      checklistTitle: 'Liste des documents requis',
      docsProgress: (done, total) => `${done} sur ${total} prêts`,
      notesLabel: 'Notes personnelles (ex. : contacts des référents, choix d’universités)',
      notesPlaceholder: 'Ajoutez vos rappels pour cette candidature...',
      sectionBenefits: '01. Couverture financière et avantages',
      sectionEligibility: '02. Critères d’éligibilité pour les candidats africains',
      eligibleFields: 'Domaines éligibles :',
      sectionSteps: '03. Étapes de candidature',
      footerNote:
        'Vérifiez toujours la date limite exacte sur le portail officiel avant de soumettre.',
      officialPortal: 'Portail officiel de candidature',
    },
    matcher: {
      title: 'Assistant d’éligibilité pour étudiants africains',
      subtitle:
        'Filtrez les bourses 2027/2028 selon votre niveau, nationalité et dispense d’IELTS.',
      close: 'Fermer l’assistant',
      levelLabel: 'Niveau d’études ou profil visé',
      scopeLabel: 'Zone géographique / nationalité africaine',
      regionLabel: 'Destination d’études souhaitée',
      noIeltsTitle: 'Sans IELTS / Attestation de langue acceptée',
      noIeltsDesc:
        'Prioriser les bourses qui n’exigent pas de test IELTS payant ou acceptent une attestation d’enseignement en anglais.',
      programMatchSingular: 'programme correspond à',
      programMatchPlural: 'programmes correspondent à',
      yourProfile: 'votre profil',
      showMatches: 'Voir les résultats',
      levelOptions: {
        all: 'Tout niveau',
        Bachelor: 'Licence / Bachelor',
        Master: 'Master',
        PhD: 'Doctorat / PhD',
        Postdoc: 'Postdoctorat',
        Professional: 'Jeune professionnel / Cadre',
      },
      scopeOptions: {
        all: 'Toute nationalité africaine',
        'Sub-Saharan Africa': 'Afrique subsaharienne',
        'Commonwealth Africa': 'Afrique du Commonwealth (CM, NG, GH, KE...)',
        'AU Member States': 'États membres de l’Union Africaine',
      },
      regionOptions: {
        all: 'Monde entier (Toutes régions)',
        Europe: 'Europe & Schengen',
        'United Kingdom': 'Royaume-Uni',
        'North America': 'Amérique du Nord (USA / Canada)',
        Asia: 'Asie (Japon / Corée du Sud)',
        'Intra-Africa': 'En Afrique (Panafricain)',
        Oceania: 'Australie',
      },
    },
    guides: {
      heading: 'Guides pratiques de candidature',
      subheading:
        'Conseils concrets sur les dispenses d’IELTS, la rédaction des essais de leadership, la légalisation des relevés de notes et les preuves financières pour le visa.',
      runMatcher: 'Lancer le test d’éligibilité',
      includesTemplate: 'Inclut un modèle de lettre à copier',
      includesChecklist: 'Inclut une liste de contrôle',
      readGuide: 'Lire le guide',
      actionChecklist: 'Liste d’actions',
      templateHeader: 'Modèle d’attestation de langue (Scolarité)',
      copyTemplate: 'Copier le modèle',
      copied: 'Copié',
      closeGuide: 'Fermer le guide',
    },
    footer: {
      disclaimer:
        'Répertoire indépendant de bourses, fellowships, stages et échanges conçu pour les étudiants d’Afrique. Tous les liens renvoient directement aux portails officiels sans frais de dossier.',
    },
    admin: {
      buttonLabel: 'Gérer les bourses',
      portalTitle: 'Portail de gestion des bourses',
      portalSubtitle:
        'Ajoutez, modifiez ou supprimez des opportunités — publication en direct pour tous les étudiants.',
      signInTitle: 'Connexion administrateur',
      signInDesc:
        'Connectez-vous avec votre compte Google administrateur autorisé pour publier ou supprimer des bourses en temps réel.',
      signInGoogle: 'Se connecter avec Google',
      signOut: 'Déconnexion',
      notAdminTitle: 'Accès administrateur requis',
      notAdminDesc:
        'Ce compte connecté ne dispose pas des droits de publication administrateur.',
      signedInAs: 'Connecté en tant que',
      tabManage: 'Gérer les offres',
      tabAdd: 'Ajouter une bourse',
      tabEdit: 'Modifier la bourse',
      syncBannerTitle: 'Catalogue de départ prêt pour la synchronisation',
      syncBannerDesc:
        'Synchronisez les 16 bourses initiales vers la base cloud, ou ajoutez/supprimez directement ci-dessous.',
      syncButton: 'Synchroniser le catalogue initial',
      syncing: 'Synchronisation...',
      searchPlaceholder: 'Filtrer par titre ou pays...',
      published: 'Publiée',
      draft: 'Brouillon',
      edit: 'Modifier',
      delete: 'Supprimer',
      confirmDelete: 'Confirmer',
      cancel: 'Annuler',
      form: {
        title: 'Titre de la bourse',
        provider: 'Organisme / Université',
        category: 'Catégorie',
        hostCountry: 'Pays d’accueil',
        region: 'Région de destination',
        coverPreset: 'Image de campus',
        studyLevels: 'Niveaux d’études ciblés',
        fundingType: 'Type de financement',
        stipendDisplay: 'Montant / Allocation affichée',
        annualValueUsd: 'Valeur annuelle estimée (USD)',
        deadlineDate: 'Date limite (AAAA-MM-JJ)',
        deadlineLabel: 'Libellé de date limite',
        eligibilityScope: 'Zone d’éligibilité africaine',
        languagePolicy: 'Exigence linguistique',
        officialUrl: 'Lien officiel de candidature',
        fieldsOfStudy: 'Domaines éligibles (séparés par des virgules)',
        summary: 'Résumé court',
        benefits: 'Avantages financiers (un par ligne)',
        eligibilityCriteria: 'Critères d’éligibilité (un par ligne)',
        requiredDocuments: 'Documents requis (un par ligne)',
        applicationSteps: 'Étapes de candidature (une par ligne)',
        publishImmediately: 'Publiée (visible immédiatement par tous les étudiants)',
        saveNew: 'Publier la bourse',
        saveChanges: 'Enregistrer',
        saving: 'Enregistrement...',
        resetForm: 'Réinitialiser',
      },
      feedbackSaved: 'Bourse publiée en direct pour tous les étudiants.',
      feedbackDeleted: 'Bourse supprimée du répertoire en direct.',
      feedbackSynced: 'Catalogue initial synchronisé avec la base cloud.',
      feedbackError: 'Échec de l’enregistrement. Vérifiez vos droits et les champs saisis.',
      close: 'Fermer le portail admin',
    },
    enums: {
      category: {
        scholarship: 'Bourse',
        fellowship: 'Fellowship',
        internship: 'Stage',
        exchange: 'Échange',
      },
      funding: {
        'Fully Funded': 'Financement complet',
        'Tuition + Stipend': 'Scolarité + Allocation',
        'Partial Funding': 'Financement partiel',
      },
      languagePolicy: {
        'No IELTS Required': 'Sans IELTS requis',
        'MOI Accepted': 'Attestation acceptée',
        'IELTS / TOEFL Required': 'IELTS / TOEFL requis',
        'French or English': 'Français ou Anglais',
      },
      region: {
        Europe: 'Europe',
        'United Kingdom': 'Royaume-Uni',
        'North America': 'Amérique du Nord',
        Asia: 'Asie',
        'Intra-Africa': 'En Afrique',
        Oceania: 'Australie',
      },
      studyLevel: {
        Bachelor: 'Licence',
        Master: 'Master',
        PhD: 'Doctorat',
        Postdoc: 'Postdoc',
        Professional: 'Professionnel',
      },
      scope: {
        'All African Countries': '54 pays africains',
        'Sub-Saharan Africa': 'Afrique subsaharienne',
        'Commonwealth Africa': 'Afrique du Commonwealth',
        'AU Member States': 'États membres de l’UA',
        'Francophone Africa': 'Afrique francophone',
      },
      status: {
        Interested: 'Intéressé',
        Preparing: 'En préparation',
        Submitted: 'Soumise',
      },
    },
  },

  ar: {
    nav: {
      scholarships: 'المنح الدراسية',
      fellowships: 'الزمالات',
      internships: 'التدريب المهني',
      exchanges: 'التبادل الطلابي',
      guides: 'الأدلة الإرشادية',
      eligibilityMatcher: 'فاحص الأهلية',
      savedList: 'المحفوظات',
      applicationGuides: 'أدلة التقديم',
      toggleMenu: 'فتح قائمة التنقل',
    },
    hero: {
      intake: 'الدورة الأكاديمية 2027 / 2028',
      nationalities: '54 دولة أفريقية',
      verifiedPortals: 'بوابات رسمية موثقة',
      title: 'المنح الدراسية والزمالات العالمية للطلاب الأفارقة',
      subtitle:
        'استكشف فرص البكالوريوس والماجستير والدكتوراه وبرامج القيادة الممولة بالكامل في أوروبا وبريطانيا وأمريكا الشمالية وآسيا وأفريقيا—مع شروط القبول وقوائم المستندات خطوة بخطوة.',
      searchPlaceholder: 'ابحث عن ألمانيا، تشيفنينغ، ماجستير، هندسة...',
      searchAria: 'ابحث عن المنح حسب الدولة أو الجامعة أو التخصص',
      exploreButton: 'تصفح الدليل',
      noIeltsQuickFilter: 'تصفية: بدون IELTS / شهادة لغة الدراسة',
      openSavedTracker: 'فتح قائمة متابعة المحفوظات',
      featuredPathways: 'برامج مميزة',
      featuredList:
        'مؤسسة ماستركارد · منحة DAAD الألمانية · تشيفنينغ · إيراسموس موندوس · الجامعة الأفريقية',
      languageLabel: 'اللغة',
      metrics: {
        programs: 'برنامجاً دولياً وأفريقياً موثقاً',
        coverage: 'تغطية الرسوم الدراسية والراتب الشهري',
        countries: 'دولة أفريقية مشمولة بالأهلية',
        noIelts: 'برامج تعفي من اختبار IELTS',
      },
    },
    regions: {
      heading: 'تصفح حسب وجهة الدراسة',
      subheading: 'اختر المنطقة الجغرافية لتصفية المنح والزمالات المتاحة فوراً.',
      showAll: 'عرض جميع الوجهات',
      cards: {
        Europe: {
          title: 'أوروبا ومنطقة شنغن',
          subtitle: 'DAAD ألمانيا، إيراسموس موندوس ومنحة إيفل الفرنسية',
        },
        'United Kingdom': {
          title: 'المملكة المتحدة',
          subtitle: 'تشيفنينغ، الكومنولث المشتركة ومؤسسة أشيناغا',
        },
        'Intra-Africa': {
          title: 'الجامعات والمراكز الأفريقية',
          subtitle: 'ماستركارد، الجامعة الأفريقية والبنك الأفريقي للتنمية',
        },
        Asia: {
          title: 'آسيا والابتكار',
          subtitle: 'منحة الحكومة اليابانية MEXT والكورية GKS',
        },
      },
    },
    directory: {
      tabs: {
        scholarship: 'المنح الدراسية',
        all: 'الكل',
        fellowship: 'الزمالات',
        internship: 'فرص التدريب',
        exchange: 'التبادل الطلابي',
        saved: 'المحفوظات',
      },
      sortLabel: 'ترتيب حسب',
      sortOptions: {
        deadline: 'الأقرب إغلاقاً',
        value: 'أعلى قيمة تمويل',
        title: 'اسم البرنامج (أ–ي)',
      },
      filters: {
        keywordPlaceholder: 'كلمة مفتاحية أو دولة...',
        keywordAria: 'تصفية الفرص بكلمة مفتاحية',
        allLevels: 'كل المراحل الدراسية',
        allFunding: 'كل أنواع التمويل',
        allRegions: 'كل الوجهات',
        allScopes: 'كل الدول الأفريقية',
        noIeltsButton: 'بدون IELTS فقط',
        resetFilters: 'إعادة تعيين',
        showingPrefix: 'عرض',
        opportunitySingular: 'فرصة',
        opportunityPlural: 'فرص',
        inSavedList: 'في قائمة محفوظاتك',
      },
      emptySavedTitle: 'قائمة المحفوظات فارغة حالياً',
      emptySavedDesc:
        'احفظ المنح أو الزمالات أو فرص التدريب لمتابعة جاهزية مستنداتك وحالة تقديمك في مكان واحد.',
      browseScholarships: 'تصفح المنح الدراسية',
      emptyFilterTitle: 'لا توجد فرص تطابق خيارات البحث الحالية',
      emptyFilterDesc:
        'جرّب إزالة أحد فلاتر الوجهة أو اللغة، أو العودة إلى عرض كافة الفئات.',
      resetAndShowAll: 'إعادة تعيين الفلاتر وعرض الكل',
    },
    card: {
      awardStipend: 'قيمة المنحة والراتب',
      deadline: 'آخر موعد للتقديم',
      closesToday: 'يغلق اليوم',
      closesInDays: (days) => `متبقي ${days} يوم`,
      nextCycle: 'الدورة القادمة قريباً',
      docsReadyCount: (done, total) => `${done}/${total} مستندات`,
      viewFullGuide: 'عرض التفاصيل',
      save: 'حفظ',
      saved: 'محفوظة',
    },
    drawer: {
      copyLink: 'نسخ الرابط',
      linkCopied: 'تم النسخ',
      closeGuide: 'إغلاق تفاصيل المنحة',
      offeredBy: 'مقدمة من',
      financialValue: 'القيمة المالية',
      deadline: 'الموعد النهائي',
      languageLabel: 'شرط اللغة',
      targetRegion: 'المنطقة',
      trackerTitle: 'متابعة التقديم الشخصية',
      trackerSubtitle:
        'حدّد المستندات التي جهّزتها ليتم حفظ تقدمك تلقائياً في متصفحك.',
      checklistTitle: 'قائمة المستندات المطلوبة',
      docsProgress: (done, total) => `${done} من ${total} جاهز`,
      notesLabel: 'ملاحظات شخصية (مثل: بيانات الأساتذة المزكين، التخصصات المختارة)',
      notesPlaceholder: 'اكتب ملاحظاتك التذكيرية للتقديم...',
      sectionBenefits: '01. المزايا والتغطية المالية',
      sectionEligibility: '02. شروط الأهلية للطلاب الأفارقة',
      eligibleFields: 'التخصصات المشمولة:',
      sectionSteps: '03. خطوات التقديم بالتفصيل',
      footerNote:
        'تحقق دائماً من الموعد النهائي المحدّث على البوابة الرسمية للجهة المانحة.',
      officialPortal: 'البوابة الرسمية للتقديم',
    },
    matcher: {
      title: 'فاحص الأهلية للطلاب الأفارقة',
      subtitle:
        'صفِّ منح 2027/2028 الموثقة حسب درجتك العلمية ونطاق الجنسية والإعفاء من IELTS.',
      close: 'إغلاق فاحص الأهلية',
      levelLabel: 'المرحلة الدراسية أو المسار المطلوب',
      scopeLabel: 'النطاق الجغرافي / الجنسية الأفريقية',
      regionLabel: 'وجهة الدراسة المفضلة',
      noIeltsTitle: 'بدون IELTS / قبول شهادة لغة الدراسة (MOI)',
      noIeltsDesc:
        'إعطاء الأولوية للمنح التي تعفي من اختبار IELTS أو تقبل إفادة الجامعة بأن الدراسة كانت بالإنجليزية.',
      programMatchSingular: 'برنامج يطابق',
      programMatchPlural: 'برامج تطابق',
      yourProfile: 'ملفك الشخصي',
      showMatches: 'عرض النتائج المطابقة',
      levelOptions: {
        all: 'أي درجة علمية',
        Bachelor: 'البكالوريوس (المرحلة الجامعية)',
        Master: 'الماجستير (الدراسات العليا)',
        PhD: 'الدكتوراه والأبحاث',
        Postdoc: 'أبحاث ما بعد الدكتوراه',
        Professional: 'المسار المهني والقيادي',
      },
      scopeOptions: {
        all: 'أي جنسية أفريقية (54 دولة)',
        'Sub-Saharan Africa': 'أفريقيا جنوب الصحراء',
        'Commonwealth Africa': 'دول الكومنولث الأفريقية',
        'AU Member States': 'الدول الأعضاء في الاتحاد الأفريقي',
      },
      regionOptions: {
        all: 'كل دول العالم',
        Europe: 'أوروبا ومنطقة شنغن',
        'United Kingdom': 'المملكة المتحدة',
        'North America': 'أمريكا الشمالية (أمريكا / كندا)',
        Asia: 'آسيا (اليابان / كوريا الجنوبية)',
        'Intra-Africa': 'داخل القارة الأفريقية',
        Oceania: 'أستراليا',
      },
    },
    guides: {
      heading: 'أدلة الاستعداد والتقديم',
      subheading:
        'أدلة عملية خطوة بخطوة تشمل الإعفاء من IELTS، وكتابة مقالات القيادة، وتصديق الشهادات، وملف التأشيرة الدراسية للطلاب الأفارقة.',
      runMatcher: 'تشغيل فاحص الأهلية',
      includesTemplate: 'يتضمن نموذج خطاب جاهز للنسخ',
      includesChecklist: 'يتضمن قائمة مهام عملية',
      readGuide: 'قراءة الدليل',
      actionChecklist: 'قائمة الخطوات المطلوبة',
      templateHeader: 'نموذج خطاب إثبات لغة الدراسة (MOI)',
      copyTemplate: 'نسخ النموذج',
      copied: 'تم النسخ',
      closeGuide: 'إغلاق الدليل',
    },
    footer: {
      disclaimer:
        'دليل متخصص للمنح والزمالات والتدريب والتبادل الطلابي موجه لطلاب القارة الأفريقية. جميع الروابط تحيل مباشرة إلى المواقع الرسمية للجامعات والحكومات دون أي رسوم.',
    },
    admin: {
      buttonLabel: 'إدارة المنح',
      portalTitle: 'لوحة إدارة المنح الدراسية',
      portalSubtitle: 'أضف أو عدّل أو احذف الفرص مباشرة — وتظهر التغييرات فوراً لجميع الطلاب.',
      signInTitle: 'تسجيل دخول المشرف',
      signInDesc:
        'سجّل الدخول بحساب Google المصرّح له بالإدارة لإضافة المنح أو تعديلها أو حذفها بشكل مباشر.',
      signInGoogle: 'تسجيل الدخول عبر Google',
      signOut: 'تسجيل الخروج',
      notAdminTitle: 'مطلوب صلاحية مشرف',
      notAdminDesc: 'الحساب المسجّل حالياً لا يملك صلاحية تعديل أو نشر المنح.',
      signedInAs: 'تم الدخول بحساب',
      tabManage: 'إدارة المنح الحالية',
      tabAdd: 'إضافة منحة جديدة',
      tabEdit: 'تعديل المنحة',
      syncBannerTitle: 'مزامنة المنح الأساسية مع السحابة',
      syncBannerDesc:
        'زامن المنح الـ 16 الأساسية مع قاعدة البيانات السحابية، أو ابدأ مباشرة بإضافة أو حذف أي منحة.',
      syncButton: 'مزامنة المنح الأساسية',
      syncing: 'جارٍ المزامنة...',
      searchPlaceholder: 'ابحث بالعنوان أو الدولة...',
      published: 'منشورة',
      draft: 'مسودة',
      edit: 'تعديل',
      delete: 'حذف',
      confirmDelete: 'تأكيد الحذف',
      cancel: 'إلغاء',
      form: {
        title: 'عنوان المنحة',
        provider: 'الجهة المانحة / الجامعة',
        category: 'الفئة',
        hostCountry: 'الدولة المستضيفة',
        region: 'المنطقة الجغرافية',
        coverPreset: 'صورة الجامعة',
        studyLevels: 'المراحل الدراسية المشمولة',
        fundingType: 'نوع التمويل',
        stipendDisplay: 'قيمة المنحة / الراتب الشهري',
        annualValueUsd: 'القيمة السنوية التقديرية (بالدولار)',
        deadlineDate: 'تاريخ الإغلاق (YYYY-MM-DD)',
        deadlineLabel: 'نص تاريخ الإغلاق',
        eligibilityScope: 'نطاق الأهلية الأفريقي',
        languagePolicy: 'شرط اللغة',
        officialUrl: 'رابط التقديم الرسمي',
        fieldsOfStudy: 'التخصصات المشمولة (مفصولة بفاصلة)',
        summary: 'ملخص تعريفي مختصر',
        benefits: 'المزايا والتغطية المالية (سطر لكل ميزة)',
        eligibilityCriteria: 'شروط الأهلية (سطر لكل شرط)',
        requiredDocuments: 'المستندات المطلوبة (سطر لكل مستند)',
        applicationSteps: 'خطوات التقديم (سطر لكل خطوة)',
        publishImmediately: 'منشورة (تظهر فوراً لجميع الطلاب)',
        saveNew: 'نشر المنحة',
        saveChanges: 'حفظ التعديلات',
        saving: 'جارٍ الحفظ...',
        resetForm: 'تفريغ الحقول',
      },
      feedbackSaved: 'تم نشر المنحة مباشرة لجميع الطلاب.',
      feedbackDeleted: 'تم حذف المنحة من الدليل المباشر.',
      feedbackSynced: 'تمت مزامنة المنح الأساسية مع قاعدة البيانات.',
      feedbackError: 'تعذر حفظ التعديلات. يرجى التحقق من صلاحية الحساب وصحة الحقول.',
      close: 'إغلاق لوحة الإدارة',
    },
    enums: {
      category: {
        scholarship: 'منحة دراسية',
        fellowship: 'زمالة',
        internship: 'تدريب مهني',
        exchange: 'تبادل طلابي',
      },
      funding: {
        'Fully Funded': 'تمويل كامل',
        'Tuition + Stipend': 'رسوم + راتب شهري',
        'Partial Funding': 'تمويل جزئي',
      },
      languagePolicy: {
        'No IELTS Required': 'لا يتطلب IELTS',
        'MOI Accepted': 'يقبل إفادة لغة الدراسة',
        'IELTS / TOEFL Required': 'يتطلب IELTS / TOEFL',
        'French or English': 'الفرنسية أو الإنجليزية',
      },
      region: {
        Europe: 'أوروبا',
        'United Kingdom': 'المملكة المتحدة',
        'North America': 'أمريكا الشمالية',
        Asia: 'آسيا',
        'Intra-Africa': 'داخل أفريقيا',
        Oceania: 'أستراليا',
      },
      studyLevel: {
        Bachelor: 'بكالوريوس',
        Master: 'ماجستير',
        PhD: 'دكتوراه',
        Postdoc: 'ما بعد الدكتوراه',
        Professional: 'مهني',
      },
      scope: {
        'All African Countries': 'كافة الدول الأفريقية',
        'Sub-Saharan Africa': 'أفريقيا جنوب الصحراء',
        'Commonwealth Africa': 'أفريقيا الكومنولث',
        'AU Member States': 'دول الاتحاد الأفريقي',
        'Francophone Africa': 'أفريقيا الفرانكوفونية',
      },
      status: {
        Interested: 'مهتم',
        Preparing: 'قيد التحضير',
        Submitted: 'تم التقديم',
      },
    },
  },
};
