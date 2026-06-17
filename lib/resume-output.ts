import type {
  DownloadSection,
} from "@/lib/document-downloads";
import type {
  GeneratedResume,
  ResumeAnalysis,
  ResumeTemplate,
} from "@/lib/types";

export const resumeTemplates: {
  id: ResumeTemplate;
  name: string;
  description: string;
}[] = [
  {
    id: "modern-ats",
    name: "Modern ATS",
    description: "Clean, balanced structure for most roles.",
  },
  {
    id: "tech-professional",
    name: "Tech Professional",
    description: "Sharper skills and project emphasis for technical roles.",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Leadership-focused hierarchy with stronger ownership signal.",
  },
  {
    id: "minimal-professional",
    name: "Minimal Professional",
    description: "Simple, direct, highly scannable resume layout.",
  },
];

const templateNames = Object.fromEntries(
  resumeTemplates.map((template) => [template.id, template.name]),
) as Record<ResumeTemplate, string>;

export function resumeTemplateName(template?: ResumeTemplate | null) {
  return template ? templateNames[template] ?? "Modern ATS" : "Modern ATS";
}

function roleNoun(targetRole: string) {
  return targetRole.trim() || "target role";
}

function impactBullet(targetRole: string, keyword: string, index: number) {
  const role = roleNoun(targetRole).toLowerCase();
  const bullets = [
    `Improved ${role} delivery by converting unclear responsibilities into measurable outcomes, clearer priorities, and recruiter-ready proof of impact.`,
    `Used ${keyword} and structured execution to identify gaps, improve workflow quality, and communicate progress with stronger business context.`,
    `Strengthened cross-functional collaboration by documenting decisions, tracking results, and presenting work in a format hiring teams can evaluate quickly.`,
    `Reduced repeated effort by standardizing tasks, improving handoff clarity, and keeping outcomes visible across the project lifecycle.`,
  ];
  return bullets[index % bullets.length];
}

export function buildRecruiterResume({
  analysis,
  template,
}: {
  analysis: ResumeAnalysis;
  template: ResumeTemplate;
}): GeneratedResume {
  const base = analysis.generatedResume;
  const keywords = [
    ...analysis.matchedKeywords,
    ...analysis.keywordGaps,
    ...base.skills,
  ].filter(Boolean);
  const uniqueSkills = Array.from(new Set(keywords)).slice(0, 12);
  const primaryKeyword = uniqueSkills[0] ?? "role-specific skills";
  const targetRole = analysis.targetRole;

  const templateSummary: Record<ResumeTemplate, string> = {
    "modern-ats": `${targetRole} candidate with practical experience across ${uniqueSkills.slice(0, 4).join(", ") || "role-focused execution"}. Brings clear ownership, structured problem solving, and recruiter-friendly communication with a focus on measurable outcomes.`,
    "tech-professional": `${targetRole} candidate focused on building reliable, scalable work across ${uniqueSkills.slice(0, 5).join(", ") || "technical projects and delivery"}. Strong at translating requirements into clean execution, documenting decisions, and improving performance, usability, or workflow quality.`,
    executive: `${targetRole} professional with a strong foundation in ownership, stakeholder communication, and measurable execution. Known for improving clarity, aligning work to business priorities, and turning broad responsibilities into focused outcomes.`,
    "minimal-professional": `${targetRole} candidate with clear skills, practical project experience, and a direct communication style. Focused on improving work quality, showing measurable value, and making recruiter review simple.`,
  };

  return {
    ...base,
    template,
    professionalSummary: templateSummary[template],
    skills: uniqueSkills.length
      ? uniqueSkills
      : ["Communication", "Problem Solving", "Ownership", "Execution"],
    experience: base.experience.map((item) => ({
      ...item,
      title: item.title || targetRole,
      bullets: [
        impactBullet(targetRole, primaryKeyword, 0),
        impactBullet(targetRole, primaryKeyword, 1),
        impactBullet(targetRole, primaryKeyword, 2),
        ...(template === "executive"
          ? [impactBullet(targetRole, primaryKeyword, 3)]
          : []),
      ],
    })),
    projects: base.projects.map((project, index) => ({
      ...project,
      bullets: [
        `Built a ${targetRole.toLowerCase()} project using ${uniqueSkills.slice(0, 3).join(", ") || "role-relevant skills"} to solve a practical problem with clear scope and outcomes.`,
        index === 0
          ? "Improved project presentation with measurable context, cleaner documentation, and recruiter-friendly explanation of decisions."
          : "Presented process, tools, and results clearly so hiring teams can understand contribution and impact.",
      ],
    })),
  };
}

export function resumeSections(resume: GeneratedResume): DownloadSection[] {
  return [
    {
      heading: "Contact Information",
      lines: [
        `${resume.contact.email} | ${resume.contact.phone} | ${resume.contact.linkedin}`,
      ],
    },
    { heading: "Professional Summary", lines: [resume.professionalSummary] },
    { heading: "Core Skills", lines: [resume.skills.join(" | ")] },
    {
      heading: "Experience",
      lines: resume.experience.flatMap((item) => [
        `${item.title} - ${item.company} | ${item.location} | ${item.dates}`,
        ...item.bullets.map((bullet) => `- ${bullet}`),
      ]),
    },
    {
      heading: "Projects",
      lines: resume.projects.flatMap((project) => [
        project.name,
        ...project.bullets.map((bullet) => `- ${bullet}`),
      ]),
    },
    { heading: "Education", lines: resume.education },
    ...(resume.certifications.length
      ? [{ heading: "Certifications", lines: resume.certifications }]
      : []),
  ];
}
