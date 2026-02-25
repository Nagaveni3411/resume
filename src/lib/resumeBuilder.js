export const RESUME_STORAGE_KEY = "resumeBuilderData";
export const RESUME_TEMPLATE_KEY = "resumeBuilderTemplate";
export const RESUME_COLOR_KEY = "resumeBuilderAccentColor";
export const RESUME_TEMPLATES = ["Classic", "Modern", "Minimal"];
export const RESUME_COLORS = [
  { name: "Teal", value: "hsl(168, 60%, 40%)" },
  { name: "Navy", value: "hsl(220, 60%, 35%)" },
  { name: "Burgundy", value: "hsl(345, 60%, 35%)" },
  { name: "Forest", value: "hsl(150, 50%, 30%)" },
  { name: "Charcoal", value: "hsl(0, 0%, 25%)" }
];
export const SKILL_CATEGORIES = [
  { key: "technical", label: "Technical Skills" },
  { key: "soft", label: "Soft Skills" },
  { key: "tools", label: "Tools & Technologies" }
];

export const emptyEducation = { institution: "", degree: "", year: "" };
export const emptyExperience = { company: "", role: "", duration: "", details: "" };
export const emptyProject = {
  title: "",
  description: "",
  techStack: [],
  liveUrl: "",
  githubUrl: ""
};

export const sampleResumeData = {
  personal: {
    name: "Aarav Sharma",
    email: "aarav.sharma@email.com",
    phone: "+91 9876543210",
    location: "Bengaluru, India"
  },
  summary:
    "Software engineer focused on frontend systems and product-quality interfaces, delivering scalable experiences and measurable outcomes across product teams while improving reliability, performance, and user clarity in each release cycle.",
  education: [{ institution: "RV College of Engineering", degree: "B.E. Computer Science", year: "2026" }],
  experience: [
    {
      company: "ProductCraft Labs",
      role: "Frontend Intern",
      duration: "Jan 2025 - Jun 2025",
      details: "Improved dashboard load speed by 38% and reduced UI defects by 22% across 3 releases."
    }
  ],
  projects: [
    {
      title: "Hiring Dashboard",
      description: "Built candidate analytics and interview status tracking, increasing recruiter efficiency by 30%.",
      techStack: ["React", "TypeScript"],
      liveUrl: "https://demo.example.com/hiring-dashboard",
      githubUrl: "https://github.com/aarav/hiring-dashboard"
    },
    {
      title: "Resume Parser",
      description: "Processed 10k+ resumes and extracted profile sections with structured output.",
      techStack: ["Node.js", "Express", "PostgreSQL"],
      liveUrl: "",
      githubUrl: "https://github.com/aarav/resume-parser"
    }
  ],
  skillsByCategory: {
    technical: ["React", "TypeScript", "Node.js", "SQL", "REST APIs"],
    soft: ["Communication", "Problem Solving"],
    tools: ["Docker", "Git", "AWS"]
  },
  links: {
    github: "https://github.com/aarav",
    linkedin: "https://linkedin.com/in/aarav"
  }
};

const ACTION_VERBS = [
  "Built",
  "Developed",
  "Designed",
  "Implemented",
  "Led",
  "Improved",
  "Created",
  "Optimized",
  "Automated"
];

export function createEmptyResumeData() {
  return {
    personal: { name: "", email: "", phone: "", location: "" },
    summary: "",
    education: [{ ...emptyEducation }],
    experience: [{ ...emptyExperience }],
    projects: [{ ...emptyProject }],
    skillsByCategory: {
      technical: [],
      soft: [],
      tools: []
    },
    links: { github: "", linkedin: "" }
  };
}

function normalizeArray(list, fallback) {
  if (!Array.isArray(list) || list.length === 0) return [{ ...fallback }];
  return list.map((item) => ({ ...fallback, ...(item || {}) }));
}

export function getSkillList(skillsText) {
  return (skillsText || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeSkillsByCategory(raw) {
  const legacySkills = getSkillList(raw?.skills || "");
  const rawSkills = raw?.skillsByCategory || {};
  return {
    technical: Array.isArray(rawSkills.technical)
      ? rawSkills.technical.map((x) => String(x).trim()).filter(Boolean)
      : legacySkills,
    soft: Array.isArray(rawSkills.soft) ? rawSkills.soft.map((x) => String(x).trim()).filter(Boolean) : [],
    tools: Array.isArray(rawSkills.tools) ? rawSkills.tools.map((x) => String(x).trim()).filter(Boolean) : []
  };
}

function normalizeProjects(rawProjects) {
  return normalizeArray(rawProjects, emptyProject).map((project) => {
    const title = project.title || project.name || "";
    const description = project.description || project.summary || "";
    const techStack = Array.isArray(project.techStack)
      ? project.techStack.map((x) => String(x).trim()).filter(Boolean)
      : getSkillList(project.stack || "");

    return {
      ...emptyProject,
      ...project,
      title: String(title || ""),
      description: String(description || ""),
      techStack,
      liveUrl: String(project.liveUrl || ""),
      githubUrl: String(project.githubUrl || "")
    };
  });
}

export function normalizeResumeData(raw) {
  const base = createEmptyResumeData();
  if (!raw || typeof raw !== "object") return base;

  return {
    personal: { ...base.personal, ...(raw.personal || {}) },
    summary: typeof raw.summary === "string" ? raw.summary : "",
    education: normalizeArray(raw.education, emptyEducation),
    experience: normalizeArray(raw.experience, emptyExperience),
    projects: normalizeProjects(raw.projects),
    skillsByCategory: normalizeSkillsByCategory(raw),
    links: { ...base.links, ...(raw.links || {}) }
  };
}

export function readResumeData() {
  try {
    const raw = localStorage.getItem(RESUME_STORAGE_KEY);
    if (!raw) return createEmptyResumeData();
    return normalizeResumeData(JSON.parse(raw));
  } catch {
    return createEmptyResumeData();
  }
}

export function writeResumeData(data) {
  localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(normalizeResumeData(data)));
}

export function readResumeTemplate() {
  try {
    const stored = localStorage.getItem(RESUME_TEMPLATE_KEY) || "Classic";
    return RESUME_TEMPLATES.includes(stored) ? stored : "Classic";
  } catch {
    return "Classic";
  }
}

export function writeResumeTemplate(template) {
  const safe = RESUME_TEMPLATES.includes(template) ? template : "Classic";
  localStorage.setItem(RESUME_TEMPLATE_KEY, safe);
  return safe;
}

export function readResumeColor() {
  const fallback = RESUME_COLORS[0].value;
  try {
    const stored = localStorage.getItem(RESUME_COLOR_KEY) || fallback;
    return RESUME_COLORS.some((item) => item.value === stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function writeResumeColor(color) {
  const fallback = RESUME_COLORS[0].value;
  const safe = RESUME_COLORS.some((item) => item.value === color) ? color : fallback;
  localStorage.setItem(RESUME_COLOR_KEY, safe);
  return safe;
}

export function getAllSkills(data) {
  const draft = normalizeResumeData(data);
  return [...draft.skillsByCategory.technical, ...draft.skillsByCategory.soft, ...draft.skillsByCategory.tools];
}

function countWords(text) {
  return (text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function hasMeaningfulEntry(entry) {
  return Object.values(entry || {}).some((value) => {
    if (Array.isArray(value)) return value.length > 0;
    return String(value || "").trim() !== "";
  });
}

function hasNumberImpact(text) {
  return /(\d+(\.\d+)?\s*%|\b\d+(\.\d+)?\s*[xk]\b|\b\d+(\.\d+)?\b)/i.test(text || "");
}

export function hasNumericIndicator(text) {
  return hasNumberImpact(text);
}

export function startsWithActionVerb(line) {
  const text = (line || "").trim();
  if (!text) return true;
  return ACTION_VERBS.some((verb) => new RegExp(`^[-*•]?\\s*${verb}\\b`, "i").test(text));
}

export function getBulletGuidance(text) {
  return (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({
      line,
      needsActionVerb: !startsWithActionVerb(line),
      needsNumbers: !hasNumericIndicator(line)
    }));
}

export function calculateAtsV1(data) {
  const draft = normalizeResumeData(data);
  const skills = getAllSkills(draft);
  const summary = (draft.summary || "").trim();
  const summaryWords = countWords(summary);

  const checks = {
    hasName: Boolean((draft.personal.name || "").trim()),
    hasEmail: Boolean((draft.personal.email || "").trim()),
    summaryLongEnough: summary.length > 50,
    hasExperienceWithBullets: draft.experience.some((item) => (item.details || "").trim().length > 0),
    hasEducation: draft.education.some((item) => item.institution.trim() || item.degree.trim() || item.year.trim()),
    enoughSkills: skills.length >= 5,
    hasProject: draft.projects.some(hasMeaningfulEntry),
    hasPhone: Boolean((draft.personal.phone || "").trim()),
    hasLinkedin: Boolean((draft.links.linkedin || "").trim()),
    hasGithub: Boolean((draft.links.github || "").trim()),
    summaryHasActionVerb: ACTION_VERBS.some((verb) => new RegExp(`\\b${verb}\\b`, "i").test(summary))
  };

  let score = 0;
  if (checks.hasName) score += 10;
  if (checks.hasEmail) score += 10;
  if (checks.summaryLongEnough) score += 10;
  if (checks.hasExperienceWithBullets) score += 15;
  if (checks.hasEducation) score += 10;
  if (checks.enoughSkills) score += 10;
  if (checks.hasProject) score += 10;
  if (checks.hasPhone) score += 5;
  if (checks.hasLinkedin) score += 5;
  if (checks.hasGithub) score += 5;
  if (checks.summaryHasActionVerb) score += 10;

  const suggestions = [];
  if (!checks.hasName) suggestions.push("Add your full name (+10 points).");
  if (!checks.hasEmail) suggestions.push("Add a professional email (+10 points).");
  if (!checks.summaryLongEnough) suggestions.push("Add a professional summary (+10 points).");
  if (!checks.hasExperienceWithBullets) suggestions.push("Add experience bullets with impact (+15 points).");
  if (!checks.hasEducation) suggestions.push("Add at least one education entry (+10 points).");
  if (!checks.enoughSkills) suggestions.push("Add at least 5 skills (+10 points).");
  if (!checks.hasProject) suggestions.push("Add at least one project (+10 points).");
  if (!checks.hasPhone) suggestions.push("Add phone number (+5 points).");
  if (!checks.hasLinkedin) suggestions.push("Add LinkedIn profile (+5 points).");
  if (!checks.hasGithub) suggestions.push("Add GitHub profile (+5 points).");
  if (!checks.summaryHasActionVerb) suggestions.push("Use action verbs in summary (+10 points).");

  let bandLabel = "Needs Work";
  let bandColor = "#B91C1C";
  if (score >= 41 && score <= 70) {
    bandLabel = "Getting There";
    bandColor = "#B45309";
  }
  if (score >= 71) {
    bandLabel = "Strong Resume";
    bandColor = "#166534";
  }

  return {
    score: Math.min(100, score),
    suggestions,
    checks,
    summaryWords,
    bandLabel,
    bandColor
  };
}

export function getTopImprovements(data) {
  const result = calculateAtsV1(data);
  return result.suggestions.slice(0, 3);
}

export function buildResumePlainText(data) {
  const draft = normalizeResumeData(data);
  const lines = [];
  const contact = [draft.personal.email, draft.personal.phone, draft.personal.location].filter((x) => (x || "").trim());

  lines.push(draft.personal.name || "Full Name");
  if (contact.length) lines.push(contact.join(" | "));

  if (draft.summary.trim()) {
    lines.push("");
    lines.push("Summary");
    lines.push(draft.summary.trim());
  }

  const education = draft.education.filter(hasMeaningfulEntry);
  if (education.length) {
    lines.push("");
    lines.push("Education");
    education.forEach((item) => {
      const row = [item.degree, item.institution].filter((x) => (x || "").trim()).join(" - ");
      lines.push(item.year ? `${row} (${item.year})` : row);
    });
  }

  const experience = draft.experience.filter(hasMeaningfulEntry);
  if (experience.length) {
    lines.push("");
    lines.push("Experience");
    experience.forEach((item) => {
      const title = [item.role, item.company].filter((x) => (x || "").trim()).join(" at ");
      lines.push(item.duration ? `${title} (${item.duration})` : title);
      (item.details || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .forEach((line) => lines.push(`- ${line}`));
    });
  }

  const projects = draft.projects.filter(hasMeaningfulEntry);
  if (projects.length) {
    lines.push("");
    lines.push("Projects");
    projects.forEach((item) => {
      lines.push(item.title || "Project");
      if (item.description.trim()) lines.push(item.description.trim());
      if ((item.techStack || []).length) lines.push(`Tech: ${item.techStack.join(", ")}`);
      if ((item.liveUrl || "").trim()) lines.push(`Live: ${item.liveUrl.trim()}`);
      if ((item.githubUrl || "").trim()) lines.push(`GitHub: ${item.githubUrl.trim()}`);
    });
  }

  const skills = getAllSkills(draft);
  if (skills.length) {
    lines.push("");
    lines.push("Skills");
    lines.push(skills.join(", "));
  }

  if (draft.links.github.trim() || draft.links.linkedin.trim()) {
    lines.push("");
    lines.push("Links");
    if (draft.links.github.trim()) lines.push(`GitHub: ${draft.links.github.trim()}`);
    if (draft.links.linkedin.trim()) lines.push(`LinkedIn: ${draft.links.linkedin.trim()}`);
  }

  return lines.join("\n");
}
