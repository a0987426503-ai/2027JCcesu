export type TierCode = 'tier_one' | 'tier_two' | 'tier_three';

export interface ProviderRecord {
  id: string;
  slug: string;
  rank: number;
  name: string;
  featured: boolean;
  featured_order: number | null;
  affiliate_url: string;
  promo_code: string;
  launched_year: number;
  min_monthly_price: number;
  plans_summary: string;
  line_type_raw: string;
  line_category: 'dedicated' | 'dedicated_bgp' | 'live_dedicated';
  protocols_raw: string;
  protocols: string[];
  device_limit_type: string;
  client_support: string;
  refund_policy: string;
  data_updated_at: string;
  highlight_summary: string;
}

export interface PlanRecord {
  id: string;
  brand_id: string;
  name: string;
  period: 'month' | 'year' | 'one_time';
  price: number;
  currency: string;
  data_gb: number;
  data_period: 'monthly_reset' | 'annual_total' | 'lifetime_quota';
  is_primary_monthly: boolean;
  note: string;
}

export interface ScenarioTopic {
  id: string;
  slug: string;
  title: string;
  keyword_level: number;
  target_keywords: string[];
  summary: string;
  updated_at: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface ArticleFaqItem {
  q: string;
  a: string;
}

export interface ArticleComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TechnicalArticle {
  id: string;
  slug: string;
  title: string;
  keyword_level: number;
  category: string;
  target_keywords: string[];
  status: string;
  summary: string;
  core_takeaway: string;
  sections: ArticleSection[];
  comparisonTable?: ArticleComparisonTable;
  faq: ArticleFaqItem[];
  updated_at: string;
}

export interface ScoreBreakdown {
  lineScore: number;
  protocolScore: number;
  longevityScore: number;
  transparencyScore: number;
}

export interface EvaluatedProvider {
  provider: ProviderRecord;
  effectiveRank: number;
  plans: PlanRecord[];
  primaryMonthlyPlan?: PlanRecord;
  annualPlan?: PlanRecord;
  oncePlan?: PlanRecord;
  entryMonthlyPrice: number | null;
  bestMonthlyUnitCost: number | null;
  annualMonthlyEquiv: number | null;
  lineLabel: string;
  scoreTotal: number;
  scoreBreakdown: ScoreBreakdown;
  tierCode: TierCode;
  tierName: string;
  tierReason: string;
  hasHighTraffic: boolean;
  hasAnnualReset: boolean;
  hasOneTimePack: boolean;
  isVeteran: boolean;
  supportsTrojanOrVless: boolean;
}

export interface SpecialtyBoard {
  key: 'overall' | 'iepl' | 'budget' | 'annual' | 'traffic' | 'backup';
  title: string;
  shortLabel: string;
  description: string;
  items: EvaluatedProvider[];
}

export interface ComparePair {
  pairSlug: string;
  left: EvaluatedProvider;
  right: EvaluatedProvider;
}

export interface SectionAnchor {
  id: string;
  label: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type JsonLdRecord = Record<string, unknown>;
