/**
 * Types and interfaces for the Fake News Awareness Detector
 */

export interface KeywordMatch {
  keyword: string;
  index: number;
}

export interface CheckResult {
  headline: string;
  checkedAt: string;
  isSuspicious: boolean;
  detectedKeywords: string[];
  message: string;
  advice: string;
}

export interface CodeFile {
  name: string;
  path: string;
  language: string;
  description: string;
  content: string;
  explanations: LineExplanation[];
}

export interface LineExplanation {
  lineNum: number;
  code: string;
  explanation: string;
}

export interface VivaQuestion {
  question: string;
  answer: string;
  topic: string;
}
