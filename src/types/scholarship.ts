export type OpportunityCategory =
  | 'scholarship'
  | 'fellowship'
  | 'internship'
  | 'exchange';

export type StudyLevel =
  | 'Bachelor'
  | 'Master'
  | 'PhD'
  | 'Postdoc'
  | 'Professional';

export type FundingType =
  | 'Fully Funded'
  | 'Tuition + Stipend'
  | 'Partial Funding';

export type DestinationRegion =
  | 'Europe'
  | 'United Kingdom'
  | 'North America'
  | 'Asia'
  | 'Intra-Africa'
  | 'Oceania';

export type AfricanEligibilityScope =
  | 'All African Countries'
  | 'Sub-Saharan Africa'
  | 'Commonwealth Africa'
  | 'AU Member States'
  | 'Francophone Africa';

export type LanguagePolicy =
  | 'No IELTS Required'
  | 'MOI Accepted'
  | 'IELTS / TOEFL Required'
  | 'French or English';

export interface ScholarshipItem {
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
  annualValueUsd: number;
  deadlineDate: string; // YYYY-MM-DD or '2027-12-31' for rolling
  deadlineLabel: string;
  isRolling?: boolean;
  eligibilityScope: AfricanEligibilityScope;
  languagePolicy: LanguagePolicy;
  fieldsOfStudy: string[];
  summary: string;
  benefits: string[];
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  applicationSteps: string[];
  officialUrl: string;
  featured?: boolean;
}

export type ApplicationStatus = 'Interested' | 'Preparing' | 'Submitted';

export interface SavedScholarshipRecord {
  id: string;
  status: ApplicationStatus;
  checkedDocs: string[];
  notes: string;
  savedAt: string;
}

export interface GuideArticle {
  id: string;
  index: string;
  title: string;
  readTime: string;
  topic: string;
  summary: string;
  keyTakeaways: string[];
  templateSnippet?: string;
}
