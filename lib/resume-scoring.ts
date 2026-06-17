import type {
  GeneratedResume,
  ResumeAnalysis,
  ResumeMetrics,
  ResumeSuggestion,
  ScoreCategory,
} from "@/lib/types";

const actionVerbs = [
  "achieved",
  "automated",
  "built",
  "created",
  "delivered",
  "designed",
  "drove",
  "improved",
  "increased",
  "launched",
  "led",
  "managed",
  "optimized",
  "owned",
  "reduced",
  "shipped",
  "scaled",
  "streamlined",
];

const weakPhrases = [
  "responsible for",
  "worked on",
  "helped with",
  "assisted with",
  "participated in",
  "various tasks",
  "hard worker",
  "team player",
];

const requiredSections = [
  "summary",
  "experience",
  "skills",
  "education",
  "projects",
];

const roleKeywordMap: Record<string, string[]> = {
  accountant: ["gst", "tally", "ledger", "reconciliation", "audit", "tax"],
  analyst: ["sql", "dashboard", "analysis", "excel", "insights", "forecast"],
  backend: ["api", "database", "system design", "node", "testing", "cloud"],
  bpo: ["customer", "calls", "resolution", "sla", "crm", "quality"],
  customer: ["customer", "tickets", "resolution", "sla", "crm", "quality"],
  data: ["sql", "python", "dashboard", "model", "pipeline", "analysis"],
  designer: [
    "figma",
    "research",
    "prototype",
    "accessibility",
    "design system",
    "usability",
  ],
  developer: ["typescript", "react", "api", "database", "testing", "cloud"],
  devops: ["ci/cd", "docker", "kubernetes", "cloud", "monitoring", "automation"],
  engineer: ["typescript", "react", "api", "database", "testing", "cloud"],
  fresher: ["project", "internship", "skills", "certification", "teamwork", "learning"],
  frontend: ["react", "typescript", "responsive", "performance", "ui", "accessibility"],
  graduate: ["project", "internship", "skills", "training", "teamwork", "learning"],
  hr: ["recruitment", "onboarding", "employee", "screening", "payroll", "engagement"],
  marketing: ["campaign", "conversion", "seo", "content", "growth", "brand"],
  manager: [
    "roadmap",
    "stakeholder",
    "metrics",
    "launch",
    "strategy",
    "prioritization",
  ],
  operations: ["process", "vendor", "sla", "workflow", "inventory", "efficiency"],
  sales: ["pipeline", "quota", "crm", "prospecting", "revenue", "enterprise"],
  teacher: ["lesson", "curriculum", "students", "assessment", "learning", "classroom"],
};

function clamp(score: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(score)));
}

function recruiterScore(rawScore: number) {
  if (rawScore < 55) return clamp(45 + (rawScore / 55) * 13, 45, 58);
  if (rawScore < 70) return clamp(60 + ((rawScore - 55) / 15) * 12, 60, 72);
  if (rawScore < 84) return clamp(75 + ((rawScore - 70) / 14) * 10, 75, 85);
  return clamp(86 + ((rawScore - 84) / 16) * 8, 86, 94);
}

function countMatches(text: string, terms: string[]) {
  return terms.reduce((total, term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`\\b${escaped}\\b`, "gi");
    return total + (text.match(pattern)?.length ?? 0);
  }, 0);
}

function splitBullets(text: string) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const explicitBullets = lines.filter((line) => /^[-*\u2022]\s+/.test(line));
  if (explicitBullets.length) return explicitBullets;

  return lines.filter(
    (line) =>
      line.length > 45 &&
      !requiredSections.some((section) => line.toLowerCase() === section),
  );
}

function scoreStatus(score: number): ScoreCategory["status"] {
  if (score >= 82) return "strong";
  if (score >= 66) return "needs-work";
  return "critical";
}

function roleKeywords(targetRole: string) {
  const normalized = targetRole.toLowerCase();
  const matches = Object.entries(roleKeywordMap)
    .filter(([role]) => normalized.includes(role))
    .flatMap(([, keywords]) => keywords);

  return matches.length
    ? Array.from(new Set(matches))
    : ["impact", "metrics", "ownership", "collaboration", "execution"];
}

function readabilityScore(wordCount: number, longSentenceCount: number) {
  const lengthScore =
    wordCount >= 350 && wordCount <= 850
      ? 92
      : wordCount >= 250 && wordCount <= 1050
        ? 78
        : wordCount < 250
          ? 54
          : 62;

  return clamp(lengthScore - Math.min(longSentenceCount * 3, 18));
}

function buildSuggestionSet({
  quantifiedBulletCount,
  bulletCount,
  missingSections,
  weakPhraseCount,
  keywordGaps,
  actionVerbCount,
  targetRole,
}: {
  quantifiedBulletCount: number;
  bulletCount: number;
  missingSections: string[];
  weakPhraseCount: number;
  keywordGaps: string[];
  actionVerbCount: number;
  targetRole: string;
}): ResumeSuggestion[] {
  const suggestions: ResumeSuggestion[] = [];
  const quantifiedRatio = bulletCount ? quantifiedBulletCount / bulletCount : 0;

  if (quantifiedRatio < 0.45) {
    suggestions.push({
      priority: "High",
      title: "Add measurable achievements",
      why: "Recruiters trust clear proof faster than responsibility lists. Numbers make your work easier to compare.",
      action:
        "Rewrite your strongest bullets with a number, scale marker, or before-and-after result.",
      example:
        "Improved onboarding flow, reducing training time by 28% for 40+ new users per week.",
    });
  }

  if (keywordGaps.length) {
    suggestions.push({
      priority: "High",
      title: "Add role-specific keywords",
      why: `Your resume should sound closer to real ${targetRole} job descriptions without stuffing keywords.`,
      action: `Add these terms where truthful: ${keywordGaps.slice(0, 5).join(", ")}.`,
      example: `Built a ${keywordGaps[0]}-focused project that improved team execution and customer outcomes.`,
    });
  }

  if (missingSections.length) {
    suggestions.push({
      priority: "Medium",
      title: "Improve missing sections",
      why: "Recruiters scan familiar headings quickly. Missing sections make useful proof harder to find.",
      action: `Add clear headings for: ${missingSections.join(", ")}.`,
      example:
        "Use simple headings like Experience, Skills, Projects, and Education instead of creative labels.",
    });
  }

  if (weakPhraseCount > 0) {
    suggestions.push({
      priority: "Medium",
      title: "Replace passive language",
      why: "Phrases like responsible for make the resume sound task-based rather than achievement-based.",
      action:
        "Start bullets with a stronger action verb and connect the work to a clear result.",
      example:
        "Led weekly funnel analysis that identified a 17% drop-off and informed three conversion experiments.",
    });
  }

  if (actionVerbCount < 7) {
    suggestions.push({
      priority: "Low",
      title: "Use stronger action verbs",
      why: "Strong verbs help recruiters understand ownership in the first few seconds.",
      action:
        "Use direct verbs such as led, shipped, optimized, automated, reduced, scaled, and launched.",
      example:
        "Automated reporting workflow and saved 6 hours per week across the operations team.",
    });
  }

  return suggestions.slice(0, 5);
}

function buildBeforeAfter(bullets: string[], targetRole: string) {
  const weakBullet =
    bullets.find((bullet) =>
      /(responsible for|worked on|helped|managed|handled|assisted)/i.test(bullet),
    ) ?? bullets[0] ?? "Managed onboarding process";

  const before = weakBullet
    .replace(/^[-*\u2022]\s+/, "")
    .replace(/\.$/, "")
    .trim();

  return {
    before: before.length > 92 ? `${before.slice(0, 89)}...` : before,
    after: `Improved ${targetRole.toLowerCase()} outcomes by adding measurable proof, clearer scope, and recruiter-ready impact.`,
  };
}

function improvedSummary(targetRole: string, keywordHits: string[]) {
  const keywords = keywordHits.length
    ? keywordHits.slice(0, 3).join(", ")
    : "clear ownership, practical execution, and measurable impact";

  return `${targetRole} candidate with experience across ${keywords}. Focused on building clear outcomes, improving team workflows, and communicating work in a way recruiters can understand quickly.`;
}

function improvedBullets({
  targetRole,
  keywordGaps,
}: {
  targetRole: string;
  keywordGaps: string[];
}) {
  const keyword = keywordGaps[0] ?? "team";
  return [
    `Improved ${targetRole.toLowerCase()} workflow by clarifying priorities, reducing repeated effort, and creating a more reliable execution process.`,
    `Used ${keyword} insights to identify improvement areas, support better decisions, and communicate progress clearly to stakeholders.`,
    "Converted daily responsibilities into outcome-focused work by tracking progress, documenting results, and highlighting measurable impact.",
  ];
}

function extractProfileDetails(resumeText: string) {
  const lines = resumeText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const email = resumeText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
  const phone = resumeText.match(/(?:\+91[\s-]?)?[6-9]\d{9}/)?.[0];
  const linkedin = resumeText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s)]+/i)?.[0];
  const ignored = new Set([
    "summary",
    "professional summary",
    "experience",
    "skills",
    "education",
    "projects",
    "certifications",
  ]);
  const name =
    lines.find((line) => {
      const normalized = line.toLowerCase().replace(/[:\-]/g, "").trim();
      return (
        line.length <= 48 &&
        /^[a-zA-Z .]+$/.test(line) &&
        !ignored.has(normalized) &&
        !line.includes("@")
      );
    }) ?? "FULL NAME";

  return {
    fullName: name.toUpperCase(),
    email: email ?? "email@example.com",
    phone: phone ?? "+91 90000 00000",
    linkedin: linkedin ?? "linkedin.com/in/your-profile",
  };
}

function buildGeneratedResume({
  resumeText,
  targetRole,
  summary,
  bullets,
  keywordHits,
  keywordGaps,
}: {
  resumeText: string;
  targetRole: string;
  summary: string;
  bullets: string[];
  keywordHits: string[];
  keywordGaps: string[];
}): GeneratedResume {
  const profile = extractProfileDetails(resumeText);
  const skills = Array.from(
    new Set([
      ...keywordHits,
      ...keywordGaps.slice(0, 4),
      "Communication",
      "Problem Solving",
      "Ownership",
    ]),
  ).slice(0, 10);

  return {
    fullName: profile.fullName,
    contact: {
      email: profile.email,
      phone: profile.phone,
      linkedin: profile.linkedin,
    },
    professionalSummary: summary,
    skills,
    experience: [
      {
        title: targetRole,
        company: "Relevant Experience",
        location: "India",
        dates: "Recent",
        bullets,
      },
    ],
    projects: [
      {
        name: `${targetRole} Portfolio Project`,
        bullets: [
          `Built a role-focused project demonstrating ${skills.slice(0, 3).join(", ")} with clear problem framing and outcome-driven execution.`,
          "Documented approach, tools, decisions, and measurable results so recruiters can understand impact quickly.",
        ],
      },
    ],
    education: [
      "Degree / Program Name - College or University Name",
      "Relevant coursework, academic projects, or placement preparation work",
    ],
    certifications: [
      "Relevant certification or training - add credential name if applicable",
    ],
  };
}

function careerTip(score: number, targetRole: string) {
  if (score < 55) {
    return `Before applying for ${targetRole} roles, fix the top three resume issues first. Better sequencing matters more than sending more applications.`;
  }
  if (score < 75) {
    return "Apply after strengthening your best 3-5 bullets with proof. Recruiters notice clear outcomes before they notice design.";
  }
  return `You are close. Tailor the first half of your resume to each ${targetRole} job post before sending applications.`;
}

function motivation(score: number) {
  if (score < 55) return "Strong profiles open stronger doors.";
  if (score < 75) return "Better profiles create better opportunities.";
  return "Recruiters notice clarity.";
}

export function analyzeResume({
  fileName,
  targetRole,
  resumeText,
}: {
  fileName: string;
  targetRole: string;
  resumeText: string;
}): ResumeAnalysis {
  const normalized = resumeText.toLowerCase();
  const words = normalized.match(/\b[\w'+.-]+\b/g) ?? [];
  const wordCount = words.length;
  const bullets = splitBullets(resumeText);
  const bulletCount = bullets.length;
  const quantifiedBullets = bullets.filter((bullet) =>
    /(\d+[%+$kmb]?|\b\d{2,}\b|revenue|users|customers|hours|weeks|months|cost|growth|conversion|reduced|increased|saved|improved)/i.test(
      bullet,
    ),
  );
  const sectionHits = requiredSections.filter((section) =>
    new RegExp(`\\b${section}\\b`, "i").test(resumeText),
  );
  const missingSections = requiredSections.filter(
    (section) => !sectionHits.includes(section),
  );
  const keywords = roleKeywords(targetRole);
  const keywordHits = keywords.filter((keyword) => normalized.includes(keyword));
  const keywordGaps = keywords.filter((keyword) => !keywordHits.includes(keyword));
  const actionVerbCount = countMatches(normalized, actionVerbs);
  const weakPhraseCount = countMatches(normalized, weakPhrases);
  const longSentenceCount = resumeText
    .split(/[.!?]\s+/)
    .filter((sentence) => sentence.split(/\s+/).length > 32).length;

  const quantifiedRatio = bulletCount
    ? quantifiedBullets.length / bulletCount
    : 0;
  const sectionCoverage = sectionHits.length / requiredSections.length;
  const keywordCoverage = keywordHits.length / keywords.length;
  const actionVerbDensity = wordCount ? (actionVerbCount / wordCount) * 100 : 0;

  const rawImpactScore = clamp(
    quantifiedRatio * 55 +
      Math.min(quantifiedBullets.length, 8) * 4 +
      Math.min(actionVerbCount, 14) * 1.4 -
      weakPhraseCount * 5,
  );
  const rawAtsScore = clamp(
    sectionCoverage * 70 +
      (wordCount >= 300 && wordCount <= 950 ? 18 : 8) +
      (bulletCount >= 8 ? 12 : bulletCount),
  );
  const rawJobMatchScore = clamp(
    keywordCoverage * 72 +
      Math.min(keywordHits.length, 8) * 3 +
      (targetRole.length > 4 ? 10 : 0),
  );
  const rawClarityScore = readabilityScore(wordCount, longSentenceCount);
  const rawOwnershipScore = clamp(
    Math.min(actionVerbDensity * 18, 35) +
      Math.min(actionVerbCount, 12) * 3.2 +
      Math.min(quantifiedBullets.length, 6) * 3.5,
  );

  const impactScore = recruiterScore(rawImpactScore);
  const atsScore = recruiterScore(rawAtsScore);
  const jobMatchScore = recruiterScore(rawJobMatchScore);
  const clarityScore = recruiterScore(rawClarityScore);
  const ownershipScore = recruiterScore(rawOwnershipScore);

  const categories: ScoreCategory[] = [
    {
      label: "ATS Readiness",
      score: atsScore,
      weight: 24,
      detail: `${sectionHits.length}/${requiredSections.length} standard sections are present.`,
      evidence: [
        missingSections.length
          ? `Missing: ${missingSections.join(", ")}`
          : "All core sections detected",
        `${wordCount} words reviewed`,
        `${bulletCount} recruiter-friendly bullets found`,
      ],
      status: scoreStatus(atsScore),
    },
    {
      label: "Impact",
      score: impactScore,
      weight: 30,
      detail: `${quantifiedBullets.length}/${Math.max(bulletCount, 1)} bullets include measurable proof.`,
      evidence: [
        `${quantifiedBullets.length} bullets show measurable proof`,
        `${actionVerbCount} strong action verbs found`,
        `${weakPhraseCount} vague phrases found`,
      ],
      status: scoreStatus(impactScore),
    },
    {
      label: "Job Match",
      score: jobMatchScore,
      weight: 24,
      detail: `${keywordHits.length}/${keywords.length} role keywords matched for ${targetRole}.`,
      evidence: [
        keywordHits.length
          ? `Matched: ${keywordHits.join(", ")}`
          : "No role keywords matched yet",
        keywordGaps.length
          ? `Gaps: ${keywordGaps.slice(0, 5).join(", ")}`
          : "No major keyword gaps",
      ],
      status: scoreStatus(jobMatchScore),
    },
    {
      label: "Clarity",
      score: clarityScore,
      weight: 12,
      detail:
        longSentenceCount > 0
          ? `${longSentenceCount} long sentences may slow recruiter reading.`
          : "Sentence length is scan-friendly.",
      evidence: [
        `${wordCount} words`,
        `${longSentenceCount} long sentences`,
        wordCount < 250
          ? "Resume may be too thin"
          : wordCount > 1050
            ? "Resume may be too long"
            : "Length is within a healthy range",
      ],
      status: scoreStatus(clarityScore),
    },
    {
      label: "Ownership",
      score: ownershipScore,
      weight: 10,
      detail: `${actionVerbCount} ownership verbs show scope and initiative.`,
      evidence: [
        actionVerbCount >= 8
          ? "Strong ownership language"
          : "Ownership language can be stronger",
        `${actionVerbDensity.toFixed(1)} action verbs per 100 words`,
      ],
      status: scoreStatus(ownershipScore),
    },
  ];

  const score = clamp(
    categories.reduce(
      (total, category) => total + category.score * (category.weight / 100),
      0,
    ),
  );

  const suggestions = buildSuggestionSet({
    quantifiedBulletCount: quantifiedBullets.length,
    bulletCount,
    missingSections,
    weakPhraseCount,
    keywordGaps,
    actionVerbCount,
    targetRole,
  });

  const strengths = [
    sectionCoverage >= 0.8
      ? "Your core resume sections are easy for recruiters to scan."
      : "Your resume can become stronger with a clearer standard structure.",
    quantifiedBullets.length >= 4
      ? "You already show some measurable wins recruiters can compare."
      : "Your experience can feel much stronger once you add measurable outcomes.",
    keywordCoverage >= 0.55
      ? `Your resume already includes useful ${targetRole} language.`
      : `Your resume should use more natural ${targetRole} language.`,
  ];

  const metrics: ResumeMetrics = {
    wordCount,
    bulletCount,
    quantifiedBulletCount: quantifiedBullets.length,
    sectionCoverage: Math.round(sectionCoverage * 100),
    actionVerbCount,
    keywordMatches: keywordHits.length,
    weakPhraseCount,
    matchedKeywords: keywordHits,
    keywordGaps,
  };
  const finalSummary = improvedSummary(targetRole, keywordHits);
  const finalBullets = improvedBullets({ targetRole, keywordGaps });

  return {
    id: crypto.randomUUID(),
    fileName,
    targetRole,
    score,
    summary:
      score >= 84
        ? "Strong profile with clear recruiter signals. Your next step is sharpening the first few bullets and matching each role more closely."
        : score >= 70
          ? "Your resume has a useful base, but it needs stronger proof, better job match, and clearer top sections before you apply widely."
          : "Your profile needs improvement before serious job applications. Start with proof, structure, and role-specific wording.",
    categories,
    strengths,
    improvements: suggestions.map((suggestion) => suggestion.action),
    suggestions,
    improvedSummary: finalSummary,
    improvedBullets: finalBullets,
    generatedResume: buildGeneratedResume({
      resumeText,
      targetRole,
      summary: finalSummary,
      bullets: finalBullets,
      keywordHits,
      keywordGaps,
    }),
    beforeAfter: buildBeforeAfter(bullets, targetRole),
    careerTip: careerTip(score, targetRole),
    motivation: motivation(score),
    keywords,
    matchedKeywords: keywordHits,
    keywordGaps,
    metrics,
    createdAt: new Date().toISOString(),
  };
}
