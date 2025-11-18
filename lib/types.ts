// Core severity and category types
export type AnalysisSeverity = 'green' | 'yellow' | 'red';
export type AnalysisCategory = 'clarity' | 'strategy' | 'reality';

// Issue within a paragraph
export interface Issue {
  category: AnalysisCategory;
  severity: AnalysisSeverity;
  title: string;
  description: string;
  suggestion: string;
}

// Analysis for a single paragraph
export interface ParagraphAnalysis {
  index: number;
  text: string;
  overallSeverity: AnalysisSeverity;
  issues: Issue[];
}

// Complete document analysis
export interface DocumentAnalysis {
  id: string;
  userId?: string;
  createdAt: string;
  brutalityLevel: number;
  originalText: string;
  paragraphs: ParagraphAnalysis[];
}

// API request/response types
export interface AnalyzeRequest {
  text: string;
  brutalityLevel: number;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: DocumentAnalysis;
  error?: string;
}

// Stripe checkout types
export interface CreateCheckoutRequest {
  returnUrl?: string;
}

export interface CreateCheckoutResponse {
  success: boolean;
  url?: string;
  error?: string;
}

// User/session types for usage tracking
export interface UserSession {
  id: string;
  email?: string;
  isPro: boolean;
  freeAnalysisUsed: boolean;
  createdAt: string;
}

// Summary statistics for the analysis
export interface AnalysisSummary {
  greenCount: number;
  yellowCount: number;
  redCount: number;
  topIssues: string[];
}

// Brutality level labels
export const BRUTALITY_LABELS: Record<string, string> = {
  '0-3': 'Gentle editor',
  '4-6': 'Honest colleague',
  '7-8': 'Brutal mentor',
  '9-10': 'Board-level shark',
};

export function getBrutalityLabel(level: number): string {
  if (level <= 3) return BRUTALITY_LABELS['0-3'];
  if (level <= 6) return BRUTALITY_LABELS['4-6'];
  if (level <= 8) return BRUTALITY_LABELS['7-8'];
  return BRUTALITY_LABELS['9-10'];
}
