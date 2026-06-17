const roleKeywordMap: Record<string, string[]> = {
  "Software Engineer": ["software development", "system design", "testing", "scalable applications"],
  "Frontend Developer": ["React", "TypeScript", "responsive UI", "performance"],
  "Backend Developer": ["APIs", "databases", "system design", "cloud services"],
  "Full Stack Developer": ["React", "APIs", "databases", "end-to-end delivery"],
  "Data Analyst": ["SQL", "dashboards", "insights", "Excel"],
  "Data Scientist": ["Python", "machine learning", "experiments", "modeling"],
  "Product Manager": ["roadmap", "user research", "metrics", "prioritization"],
  Marketing: ["campaigns", "content", "conversion", "brand"],
  Sales: ["pipeline", "CRM", "revenue", "prospecting"],
  HR: ["recruitment", "onboarding", "screening", "employee experience"],
};

function keywordsForRole(targetRole: string) {
  return (
    roleKeywordMap[targetRole] ??
    Object.entries(roleKeywordMap).find(([role]) =>
      targetRole.toLowerCase().includes(role.toLowerCase()),
    )?.[1] ?? ["impact", "ownership", "collaboration", "execution"]
  );
}

function clamp(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function optimizeLinkedInProfile({
  headline,
  about,
  experience,
  skills,
  targetRole,
}: {
  headline: string;
  about: string;
  experience: string;
  skills: string;
  targetRole: string;
}) {
  const keywords = keywordsForRole(targetRole);
  const text = `${headline} ${about} ${experience} ${skills}`.toLowerCase();
  const keywordMatches = keywords.filter((keyword) =>
    text.includes(keyword.toLowerCase()),
  );
  const score = clamp(
    25 +
      Math.min(headline.length, 90) * 0.18 +
      Math.min(about.length, 900) * 0.035 +
      Math.min(experience.length, 1200) * 0.025 +
      Math.min(skills.split(/[,;\n]/).filter(Boolean).length, 12) * 2 +
      keywordMatches.length * 7,
  );

  const topSkills = skills
    .split(/[,;\n]/)
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 4);

  return {
    score,
    improvedHeadline: `${targetRole} | ${keywords.slice(0, 2).join(" + ")} | Building clear, outcome-focused work`,
    improvedAbout: `I am a ${targetRole} candidate focused on ${keywords.slice(0, 3).join(", ")}. I like turning unclear problems into practical work that recruiters and teams can understand quickly.\n\nMy profile is strongest when it shows clear ownership, measurable outcomes, and role-specific skills. I bring experience across ${topSkills.length ? topSkills.join(", ") : "projects, collaboration, and execution"} and I am actively improving my profile for opportunities where I can contribute with clarity and consistency.`,
    improvedExperience:
      "Rewrite each experience entry with this structure: action verb + work owned + tool or method used + measurable result. Example: Improved reporting workflow using SQL dashboards, helping the team identify weekly performance gaps faster.",
    keywordSuggestions: keywords.filter(
      (keyword) => !keywordMatches.includes(keyword),
    ),
    profileTips: [
      "Make your headline specific to the role you want, not only your current status.",
      "Use the About section to show direction, proof, and confidence in 2-3 short paragraphs.",
      "Add skills recruiters actually search for in your target role.",
      "Rewrite experience bullets with outcomes instead of daily responsibilities.",
    ],
  };
}

export function generateCoverLetter({
  targetRole,
  companyName,
  resumeDetails,
  jobDescription,
}: {
  targetRole: string;
  companyName: string;
  resumeDetails: string;
  jobDescription?: string;
}) {
  const details = resumeDetails.trim();
  const compactDetails =
    details.length > 360 ? `${details.slice(0, 357).trim()}...` : details;
  const roleContext = jobDescription?.trim()
    ? ` The role calls for ${jobDescription.trim().slice(0, 180)}, which matches the practical strengths I would bring to the team.`
    : "";

  return {
    coverLetter: `Dear Hiring Team,\n\nI am writing to apply for the ${targetRole} role at ${companyName}. I am interested in this opportunity because it matches the kind of work I want to do next: practical, outcome-focused, and useful to the team from day one.${roleContext}\n\nMy background includes ${compactDetails || "relevant academic work, projects, and practical experience that align with this role"}. I have focused on building clear skills, taking ownership of work, and communicating value in a way recruiters and hiring teams can evaluate quickly.\n\nWhat I can bring to ${companyName} is a serious execution mindset, clear communication, and the ability to turn responsibilities into measurable progress. I would welcome the opportunity to discuss how my profile fits the role and where I can contribute.\n\nSincerely,\nYour Name`,
    tips: [
      "Keep the letter under one page.",
      "Mention one company-specific reason before sending.",
      "Replace generic claims with one concrete project or achievement.",
    ],
  };
}
