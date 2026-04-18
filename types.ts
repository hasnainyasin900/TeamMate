
export type Currency = 'PKR' | 'USD' | 'EUR';

export type ToolView = 'PARTNER_FINDER' | 'POST_OPTIMIZER' | 'PAGE_ANALYZER' | 'STRATEGY_GENERATOR' | 'TASK_MANAGER' | 'API_INTEGRATIONS';

export interface UserInputs {
  country: string;
  city?: string;
  interests?: string;
  industry?: string;
  budget: string;
  productName: string;
  category: string;
  userGoal: string;
  campaignObjective?: string;
  platforms: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING_MARKET = 'LOADING_MARKET',
  LOADING_DISCOVERY = 'LOADING_DISCOVERY',
  SELECT_PRODUCT = 'SELECT_PRODUCT',
  LOADING_STRATEGY = 'LOADING_STRATEGY',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface MarketData {
  demandScore: number;
  buyerActivity: string;
  trendDirection: string;
  seasonalInfluence: string;
  spendingBehavior: string;
  opportunityLevel: string;
  sources: { title: string; uri: string }[];
}

export interface DiscoveredProduct {
  name: string;
  category: string;
  description: string;
  pricePoint: string;
  confidenceScore: number;
  whyItWorks: string;
  potentialPartners?: string[];
  profitMargin?: string;
  trendHistory: number[];
  demandLevel: string;
  expertTip: string;
}

export interface AdMockup {
  platform: string;
  format: 
    | 'FEED' 
    | 'STORY' 
    | 'REEL' 
    | 'CAROUSEL' 
    | 'COLLECTION' 
    | 'SEARCH' 
    | 'DISPLAY' 
    | 'VIDEO'
    | 'TIKTOK_SPARK'
    | 'YOUTUBE_SKIPPABLE'
    | 'YOUTUBE_NON_SKIPPABLE'
    | 'YOUTUBE_BUMPER'
    | 'YOUTUBE_OVERLAY'
    | 'YOUTUBE_DISPLAY'
    | 'YOUTUBE_CARD';
  headline: string;
  primaryText: string;
  cta: string;
  visualDescription: string;
  carouselItems?: { imagePrompt: string; headline: string }[];
  collectionItems?: { imagePrompt: string }[];
}

export interface PlatformMetric {
  platform: string;
  spendPercentage: number;
  projectedROAS: number;
  estimatedConversions: number;
  ctr: number;
  cpc: number;
  cpa: number;
}

export interface ProductStrategy {
  markdownReport: string;
  winningScore: {
    score: number;
    verdict: 'TEST' | 'SCALE' | 'AVOID';
    strengths: string[];
    weaknesses: string[];
  };
  suggestedImagePrompts: {
    prompt: string;    ratio: string;
    style: string;
    placement: string;
  }[];
  bestPostingTimes: {
    day: string;
    times: string;
    reason: string;
  }[];
  adMockups: AdMockup[];
  estimatedPerformance: PlatformMetric[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface PostAnalysisPOI {
  x: number;
  y: number;
  label: string;
  note: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface PostAnalysis {
  designScore: number;
  viralityScore: number;
  toneOfVoice: string;
  psychologyScores: {
    urgency: number;
    clarity: number;
    authority: number;
    empathy: number;
  };
  targetAudienceMatch: string;
  visualHook: string;
  colorPsychology: string;
  suggestedLayout: string;
  attentionPoints: PostAnalysisPOI[];
  headline: string;
  headlineVariations: string[];
  adCopy: string;
  adCopyVariations: string[]; // This will hold the 5 primary text variations
  nativeTranslations: { language: string; text: string }[]; // 2 native languages
  benefitBullets: string[];
  cta: string;
  platformCtas: { platform: string; cta: string }[];
  tags: string[];
  improvementTips: string[];
  pivotSuggestions: { title: string; prompt: string; why: string }[];
}

export interface PageAnalysis {
  pageScore: number;
  engagementRate: string;
  contentFrequency: string;
  contentMix: string;
  actionableTips: string[];
}

export interface OpportunityAnalysis {
  sourcingInfo: {
    suppliers: string[];
    estimatedCost: string;
    recommendedMOQ: string;
    shippingAdvice: string;
  };
  marketDemandAnalysis: string;
  competitors: {
    name: string;
    adSpend: string;
    channels: string[];
    keyMessaging: string;
    swot: {
      strengths: string[];
      weaknesses: string[];
    };
  }[];
  marketEntryBarriers: string[];
  productLifespan: string;
  recentCampaignHighlights: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  dueDate: string;
  dependencies: string[];
}
