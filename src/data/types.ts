export type Language = 'bn' | 'en';

export type LocalizedText = {
  bn: string;
  en: string;
};

export interface ServiceItem {
  id: string;
  icon:
    | 'megaphone'
    | 'sparkles'
    | 'layout'
    | 'share'
    | 'palette'
    | 'globe'
    | 'search'
    | 'video'
    | 'barChart';
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  idealFor: LocalizedText[];
  expectedOutcomes: LocalizedText[];
}

export interface PortfolioItem {
  id: string;
  isSample: true;
  category: 'ads' | 'branding' | 'web' | 'social' | 'video';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  businessType: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  sampleOutcomeNote: LocalizedText;
  accentFrom: string;
  accentTo: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  details: LocalizedText;
  deliverable: LocalizedText;
}

export interface PackageItem {
  id: string;
  tier: 'Starter' | 'Growth' | 'Custom';
  badge?: LocalizedText;
  highlighted?: boolean;
  subtitle: LocalizedText;
  idealFor: LocalizedText;
  pricingLabel: LocalizedText;
  pricingNote: LocalizedText;
  features: LocalizedText[];
  ctaLabel: LocalizedText;
}

export interface ReviewItem {
  id: string;
  isDemo: true;
  author: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
  serviceUsed: LocalizedText;
}

export interface FaqItem {
  id: string;
  category: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface PageMeta {
  title: LocalizedText;
  description: LocalizedText;
}
