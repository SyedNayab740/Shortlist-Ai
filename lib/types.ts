export type ScoreCategory = {
  label: string;
  score: number;
  weight: number;
  detail: string;
  evidence: string[];
  status: "strong" | "needs-work" | "critical";
};

export type ResumeSuggestion = {
  priority: "High" | "Medium" | "Low";
  title: string;
  why: string;
  action: string;
  example: string;
};

export type ResumeMetrics = {
  wordCount: number;
  bulletCount: number;
  quantifiedBulletCount: number;
  sectionCoverage: number;
  actionVerbCount: number;
  keywordMatches: number;
  weakPhraseCount: number;
  matchedKeywords: string[];
  keywordGaps: string[];
};

export type GeneratedResume = {
  fullName: string;
  template?: ResumeTemplate;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
  };
  professionalSummary: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    location: string;
    dates: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    bullets: string[];
  }[];
  education: string[];
  certifications: string[];
};

export type ResumeTemplate =
  | "modern-ats"
  | "tech-professional"
  | "executive"
  | "minimal-professional";

export type ResumeAnalysis = {
  id: string;
  fileName: string;
  targetRole: string;
  score: number;
  summary: string;
  categories: ScoreCategory[];
  strengths: string[];
  improvements: string[];
  suggestions: ResumeSuggestion[];
  improvedSummary: string;
  improvedBullets: string[];
  generatedResume: GeneratedResume;
  beforeAfter: {
    before: string;
    after: string;
  };
  careerTip: string;
  motivation: string;
  keywords: string[];
  matchedKeywords: string[];
  keywordGaps: string[];
  metrics: ResumeMetrics;
  createdAt: string;
};
