const STORAGE_KEY = "placement_analysis_history_v1";
const SELECTED_KEY = "placement_selected_analysis_id_v1";

const DEFAULT_OTHER_SKILLS = ["Communication", "Problem solving", "Basic coding", "Projects"];

const SKILL_CATEGORIES = {
  coreCS: ["DSA", "OOP", "DBMS", "OS", "Networks"],
  languages: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go"],
  web: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
  data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
  cloud: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
  testing: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"],
  other: []
};

const SKILL_PATTERNS = {
  DSA: /\bdsa\b|\bdata structures?\b|\balgorithms?\b/i,
  OOP: /\boop\b|\bobject[- ]oriented\b/i,
  DBMS: /\bdbms\b|\bdatabase management\b/i,
  OS: /\bos\b|\boperating systems?\b/i,
  Networks: /\bnetworks?\b|\bnetworking\b/i,
  Java: /\bjava\b/i,
  Python: /\bpython\b/i,
  JavaScript: /\bjavascript\b|\bjs\b/i,
  TypeScript: /\btypescript\b|\bts\b/i,
  C: /\bc\b(?!\+\+|#)/i,
  "C++": /\bc\+\+\b/i,
  "C#": /\bc#\b|\bcsharp\b/i,
  Go: /\bgo(lang)?\b/i,
  React: /\breact\b/i,
  "Next.js": /\bnext\.?js\b/i,
  "Node.js": /\bnode\.?js\b/i,
  Express: /\bexpress\b/i,
  REST: /\brest\b|\brestful\b/i,
  GraphQL: /\bgraphql\b/i,
  SQL: /\bsql\b/i,
  MongoDB: /\bmongodb\b|\bmongo\b/i,
  PostgreSQL: /\bpostgresql\b|\bpostgres\b/i,
  MySQL: /\bmysql\b/i,
  Redis: /\bredis\b/i,
  AWS: /\baws\b|\bamazon web services\b/i,
  Azure: /\bazure\b/i,
  GCP: /\bgcp\b|\bgoogle cloud\b/i,
  Docker: /\bdocker\b/i,
  Kubernetes: /\bkubernetes\b|\bk8s\b/i,
  "CI/CD": /\bci\/cd\b|\bcontinuous integration\b|\bcontinuous delivery\b/i,
  Linux: /\blinux\b/i,
  Selenium: /\bselenium\b/i,
  Cypress: /\bcypress\b/i,
  Playwright: /\bplaywright\b/i,
  JUnit: /\bjunit\b/i,
  PyTest: /\bpytest\b/i
};

const QUESTION_BANK = {
  SQL: "Explain indexing in SQL and when it improves query performance.",
  React: "Explain state management options in React and when each is useful.",
  DSA: "How would you optimize search operations in sorted data?",
  "Node.js": "How does Node.js handle concurrency using the event loop?",
  Docker: "How do you reduce Docker image size while keeping builds reproducible?",
  Kubernetes: "How do readiness and liveness probes differ in Kubernetes?",
  REST: "How do you design idempotent REST endpoints for retry-safe operations?",
  GraphQL: "What are the tradeoffs between GraphQL and REST in frontend-heavy products?",
  AWS: "How would you design a fault-tolerant backend on AWS for traffic spikes?",
  Python: "How do Python generators help in memory-efficient data processing?",
  Java: "How does JVM memory management influence performance tuning decisions?",
  OOP: "How do abstraction and polymorphism improve maintainability in large codebases?",
  DBMS: "What is normalization and when would you intentionally denormalize?",
  OS: "How do context switching and scheduling affect system performance?",
  Networks: "What happens during TLS handshake and why does it matter for APIs?",
  TypeScript: "How do discriminated unions improve type safety in UI state handling?",
  MongoDB: "When would you choose MongoDB over a relational database?",
  PostgreSQL: "How do transactions and isolation levels prevent data anomalies?",
  MySQL: "How would you diagnose and fix slow MySQL queries in production?",
  Redis: "When should Redis be used as cache versus primary store?",
  Linux: "Which Linux commands do you use to debug backend issues quickly?",
  Selenium: "Which testing scenarios are best suited for Selenium?",
  Cypress: "How do you design Cypress tests to reduce flaky E2E runs?",
  Playwright: "What advantages does Playwright provide for cross-browser testing?",
  JUnit: "How do you write maintainable JUnit tests for service logic?",
  PyTest: "How do fixtures in PyTest improve test readability and reuse?",
  "Next.js": "How do SSR and SSG in Next.js affect performance and SEO?",
  Express: "How do you structure middleware in Express for auth and error handling?",
  Go: "How do goroutines and channels help build concurrent services in Go?"
};

const ENTERPRISE_COMPANIES = [
  "amazon",
  "infosys",
  "tcs",
  "tata consultancy services",
  "wipro",
  "accenture",
  "cognizant",
  "ibm",
  "google",
  "microsoft",
  "meta",
  "oracle"
];

const MID_SIZE_COMPANIES = ["zoho", "razorpay", "freshworks", "postman", "atlassian", "swiggy", "zomato"];

function uniq(items) {
  return [...new Set(items.filter(Boolean))];
}

function createEmptySkills() {
  return {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: []
  };
}

function hasDetectedPrimarySkills(extractedSkills) {
  return ["coreCS", "languages", "web", "data", "cloud", "testing"].some(
    (key) => (extractedSkills[key] || []).length > 0
  );
}

export function extractSkills(jdText = "") {
  const extracted = createEmptySkills();
  const normalized = jdText.toLowerCase();

  Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
    if (category === "other") return;
    extracted[category] = skills.filter((skill) => {
      const pattern = SKILL_PATTERNS[skill];
      if (pattern) return pattern.test(normalized);
      return normalized.includes(skill.toLowerCase());
    });
  });

  if (!hasDetectedPrimarySkills(extracted)) {
    extracted.other = [...DEFAULT_OTHER_SKILLS];
  }

  return extracted;
}

function flattenSkills(extractedSkills) {
  return uniq(
    [
      ...(extractedSkills?.coreCS || []),
      ...(extractedSkills?.languages || []),
      ...(extractedSkills?.web || []),
      ...(extractedSkills?.data || []),
      ...(extractedSkills?.cloud || []),
      ...(extractedSkills?.testing || []),
      ...(extractedSkills?.other || [])
    ]
  );
}

export function getAllExtractedSkills(extractedSkills) {
  return flattenSkills(extractedSkills);
}

export function buildDefaultConfidenceMap(extractedSkills) {
  return flattenSkills(extractedSkills).reduce((acc, skill) => {
    acc[skill] = "practice";
    return acc;
  }, {});
}

export function calculateAdjustedReadinessScore(baseScore, skillConfidenceMap) {
  const base = Number.isFinite(baseScore) ? baseScore : 0;
  const delta = Object.values(skillConfidenceMap || {}).reduce((sum, value) => {
    if (value === "know") return sum + 2;
    if (value === "practice") return sum - 2;
    return sum;
  }, 0);
  return Math.max(0, Math.min(100, base + delta));
}

export function computeReadinessScore({ extractedSkills, company, role, jdText }) {
  const detectedCategoryCount = ["coreCS", "languages", "web", "data", "cloud", "testing"].filter(
    (key) => (extractedSkills[key] || []).length > 0
  ).length;
  let score = 35;
  score += Math.min(detectedCategoryCount * 5, 30);
  if ((company || "").trim()) score += 10;
  if ((role || "").trim()) score += 10;
  if ((jdText || "").length > 800) score += 10;
  return Math.min(score, 100);
}

export function generateChecklist(extractedSkills) {
  const skills = flattenSkills(extractedSkills);
  const has = (skill) => skills.includes(skill);
  const fallback = skills.some((skill) => DEFAULT_OTHER_SKILLS.includes(skill));

  const round1 = [
    "Revise percentages, ratios, probability, and data interpretation basics.",
    "Practice timed aptitude sets and review mistakes.",
    "Prepare concise self-introduction and role-fit statement.",
    "Review resume bullets with measurable outcomes.",
    "Revise language syntax and complexity basics."
  ];
  if (has("Python") || has("Java") || has("JavaScript")) {
    round1.push("Revise standard library patterns often used in coding rounds.");
  }

  const round2 = [
    "Practice arrays, strings, hashing, and binary search under time limits.",
    "Solve recursion and dynamic programming problems with dry runs.",
    "Revise OOP pillars with practical design examples.",
    "Revise DBMS normalization, joins, indexing, and transactions.",
    "Review OS process, thread, synchronization, and deadlock concepts."
  ];
  if (has("Networks")) round2.push("Revise HTTP/TCP basics and request lifecycle.");
  if (has("SQL")) round2.push("Practice SQL joins, group by, and subqueries.");

  const round3 = [
    "Prepare a 5-minute architecture walkthrough of one major project.",
    "Explain tradeoffs and production incidents handled.",
    "Map stack decisions to measurable user or business impact.",
    "Prepare debugging stories with root-cause and validation details.",
    "List one scalability improvement you would implement next."
  ];
  if (has("React") || has("Next.js")) round3.push("Revise component state flow and rendering optimization.");
  if (has("Node.js") || has("Express")) round3.push("Revise API validation, auth middleware, and async error handling.");
  if (has("AWS") || has("Docker") || has("Kubernetes")) round3.push("Revise deployment workflow and incident response approach.");

  const round4 = [
    "Prepare STAR answers for ownership, conflict, and delivery pressure.",
    "Prepare why-this-company and why-this-role answers.",
    "Prepare 3 strengths and 1 growth area with examples.",
    "Prepare professional responses for compensation or relocation.",
    "Prepare thoughtful questions for interviewer and manager."
  ];
  if (fallback) round4.push("Prepare a 90-day learning roadmap to ramp up quickly.");

  return [
    { roundTitle: "Round 1: Aptitude / Basics", items: round1.slice(0, 8) },
    { roundTitle: "Round 2: DSA + Core CS", items: round2.slice(0, 8) },
    { roundTitle: "Round 3: Tech interview (projects + stack)", items: round3.slice(0, 8) },
    { roundTitle: "Round 4: Managerial / HR", items: round4.slice(0, 8) }
  ];
}

export function generatePlan(extractedSkills) {
  const skills = flattenSkills(extractedSkills);
  const has = (skill) => skills.includes(skill);
  const fallback = skills.some((skill) => DEFAULT_OTHER_SKILLS.includes(skill));

  return [
    {
      day: "Day 1-2",
      focus: "Basics + core CS",
      tasks: uniq([
        "Revise OOP, DBMS, OS, and networking fundamentals.",
        has("SQL") ? "Practice SQL joins, indexing, and optimization." : "Revise database schema and query basics.",
        fallback ? "Practice communication framing for technical explanations." : null
      ])
    },
    {
      day: "Day 3-4",
      focus: "DSA + coding practice",
      tasks: uniq([
        "Practice arrays, strings, linked lists, and binary search.",
        "Solve timed coding questions and document optimization steps.",
        has("DSA") ? "Revise complexity analysis and optimization patterns." : "Practice problem-solving templates."
      ])
    },
    {
      day: "Day 5",
      focus: "Project + resume alignment",
      tasks: uniq([
        "Align resume bullets with JD keywords and outcomes.",
        has("React") ? "Revise React component architecture and state management." : null,
        has("Node.js") ? "Revise backend API design and error handling." : null,
        fallback ? "Prepare two project stories with impact and ownership." : null
      ])
    },
    {
      day: "Day 6",
      focus: "Mock interview questions",
      tasks: uniq([
        "Run one technical mock and one HR mock.",
        has("Docker") || has("Kubernetes")
          ? "Practice system design tradeoffs and reliability discussions."
          : "Practice deep-dive answers for architecture and debugging.",
        fallback ? "Practice communication and structured problem-solving answers." : "Practice role-focused technical communication."
      ])
    },
    {
      day: "Day 7",
      focus: "Revision + weak areas",
      tasks: uniq([
        "Review errors from aptitude and coding practice.",
        "Revise weakest two topics with targeted questions.",
        "Finalize short revision sheet and interview notes."
      ])
    }
  ];
}

export function generateQuestions(extractedSkills) {
  const skills = flattenSkills(extractedSkills);
  const fallback = skills.some((skill) => DEFAULT_OTHER_SKILLS.includes(skill));
  const picked = [];

  skills.forEach((skill) => {
    const question = QUESTION_BANK[skill];
    if (question) picked.push(question);
  });

  if (fallback) {
    picked.push("How do you break down an unfamiliar problem under interview pressure?");
    picked.push("How would you explain a project tradeoff decision to a non-technical stakeholder?");
    picked.push("What steps do you follow when your first implementation fails test cases?");
  }

  const fallbackQuestions = [
    "Describe one challenging bug you fixed and how you validated the solution.",
    "How do you prioritize tasks when deadlines overlap?",
    "Explain one project decision where you balanced speed versus quality.",
    "How would you improve your latest project for production reliability?",
    "What metrics would you track to measure software quality?"
  ];

  return uniq([...picked, ...fallbackQuestions]).slice(0, 10);
}

export function generateCompanyIntel(company, jdText = "", extractedSkills = createEmptySkills()) {
  const companyName = (company || "").trim();
  const normalizedCompany = companyName.toLowerCase();
  const jd = (jdText || "").toLowerCase();
  const allSkills = flattenSkills(extractedSkills);

  const industry = (() => {
    if (/\b(fintech|bank|payments|insurance)\b/i.test(jd) || /pay|bank|finance/.test(normalizedCompany)) {
      return "Financial Technology";
    }
    if (/\b(healthcare|hospital|medical|pharma)\b/i.test(jd) || /health|med|pharma/.test(normalizedCompany)) {
      return "Healthcare Technology";
    }
    if (/\b(e-?commerce|retail|marketplace)\b/i.test(jd) || /mart|shop|commerce/.test(normalizedCompany)) {
      return "E-commerce";
    }
    if (allSkills.some((skill) => ["AWS", "Azure", "GCP", "Docker", "Kubernetes"].includes(skill))) {
      return "Cloud and Platform Engineering";
    }
    return "Technology Services";
  })();

  const sizeCategory = (() => {
    if (!companyName) return "Startup (<200)";
    if (ENTERPRISE_COMPANIES.some((name) => normalizedCompany.includes(name))) return "Enterprise (2000+)";
    if (MID_SIZE_COMPANIES.some((name) => normalizedCompany.includes(name))) return "Mid-size (200-2000)";
    return "Startup (<200)";
  })();

  const typicalHiringFocus =
    sizeCategory === "Enterprise (2000+)"
      ? "Structured DSA + core fundamentals with consistent performance in timed rounds."
      : "Practical problem solving with stack depth, ownership, and delivery clarity.";

  return {
    companyName: companyName || "Unknown Company",
    industry,
    sizeCategory,
    typicalHiringFocus,
    demoNote: "Demo Mode: Company intel generated heuristically."
  };
}

export function generateRoundMapping(extractedSkills, companyIntel) {
  const skills = flattenSkills(extractedSkills);
  const has = (skill) => skills.includes(skill);
  const isEnterprise = (companyIntel?.sizeCategory || "").startsWith("Enterprise");

  if (isEnterprise && has("DSA")) {
    return [
      {
        roundTitle: "Round 1: Online Test",
        focusAreas: ["DSA", "Aptitude"],
        whyItMatters: "Screens for speed, accuracy, and baseline analytical ability."
      },
      {
        roundTitle: "Round 2: Technical Fundamentals",
        focusAreas: ["DSA", "Core CS"],
        whyItMatters: "Validates depth in problem solving and computer science fundamentals."
      },
      {
        roundTitle: "Round 3: Tech + Projects",
        focusAreas: ["Project architecture", "Stack decisions"],
        whyItMatters: "Confirms applied engineering judgment in real implementation scenarios."
      },
      {
        roundTitle: "Round 4: HR",
        focusAreas: ["Communication", "Role fit"],
        whyItMatters: "Ensures professional alignment, collaboration style, and long-term fit."
      }
    ];
  }

  if (!isEnterprise && (has("React") || has("Node.js") || has("Next.js") || has("Express"))) {
    return [
      {
        roundTitle: "Round 1: Practical Coding",
        focusAreas: ["Implementation", "Debugging"],
        whyItMatters: "Assesses delivery speed and quality for day-one execution."
      },
      {
        roundTitle: "Round 2: System Discussion",
        focusAreas: ["Architecture", "Tradeoffs"],
        whyItMatters: "Evaluates ownership and technical decision-making in ambiguous situations."
      },
      {
        roundTitle: "Round 3: Culture Fit",
        focusAreas: ["Communication", "Team fit"],
        whyItMatters: "Startups require close collaboration and accountability in small teams."
      }
    ];
  }

  return [
    {
      roundTitle: "Round 1: Aptitude + Coding Basics",
      focusAreas: ["Aptitude", "Coding basics"],
      whyItMatters: "Builds confidence and baseline readiness for deeper rounds."
    },
    {
      roundTitle: "Round 2: Technical Interview",
      focusAreas: ["Core technical depth", "Problem solving"],
      whyItMatters: "Checks hands-on technical clarity and debugging approach."
    },
    {
      roundTitle: "Round 3: Project + Behavioral",
      focusAreas: ["Project impact", "Communication"],
      whyItMatters: "Connects your execution record with team and role expectations."
    }
  ];
}

function normalizeExtractedSkills(raw) {
  const base = createEmptySkills();
  if (!raw || typeof raw !== "object") return base;

  if (Array.isArray(raw.coreCS)) base.coreCS = uniq(raw.coreCS);
  if (Array.isArray(raw.languages)) base.languages = uniq(raw.languages);
  if (Array.isArray(raw.web)) base.web = uniq(raw.web);
  if (Array.isArray(raw.data)) base.data = uniq(raw.data);
  if (Array.isArray(raw.cloud)) base.cloud = uniq(raw.cloud);
  if (Array.isArray(raw.testing)) base.testing = uniq(raw.testing);
  if (Array.isArray(raw.other)) base.other = uniq(raw.other);

  if (Array.isArray(raw["Core CS"])) base.coreCS = uniq([...base.coreCS, ...raw["Core CS"]]);
  if (Array.isArray(raw.Languages)) base.languages = uniq([...base.languages, ...raw.Languages]);
  if (Array.isArray(raw.Web)) base.web = uniq([...base.web, ...raw.Web]);
  if (Array.isArray(raw.Data)) base.data = uniq([...base.data, ...raw.Data]);
  if (Array.isArray(raw["Cloud/DevOps"])) base.cloud = uniq([...base.cloud, ...raw["Cloud/DevOps"]]);
  if (Array.isArray(raw.Testing)) base.testing = uniq([...base.testing, ...raw.Testing]);
  if (Array.isArray(raw.General)) base.other = uniq([...base.other, ...DEFAULT_OTHER_SKILLS]);

  if (!hasDetectedPrimarySkills(base) && base.other.length === 0) {
    base.other = [...DEFAULT_OTHER_SKILLS];
  }

  return base;
}

function normalizeChecklist(raw, extractedSkills) {
  if (Array.isArray(raw)) {
    return raw
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        roundTitle: String(item.roundTitle || item.round || "Round"),
        items: Array.isArray(item.items) ? item.items.map(String) : []
      }));
  }

  if (raw && typeof raw === "object") {
    return Object.entries(raw).map(([roundTitle, items]) => ({
      roundTitle,
      items: Array.isArray(items) ? items.map(String) : []
    }));
  }

  return generateChecklist(extractedSkills);
}

function normalizePlan(raw, extractedSkills) {
  if (Array.isArray(raw)) {
    return raw
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        day: String(item.day || "Day"),
        focus: String(item.focus || "Focus"),
        tasks: Array.isArray(item.tasks) ? item.tasks.map(String) : []
      }));
  }
  return generatePlan(extractedSkills);
}

function normalizeRoundMapping(raw, extractedSkills, companyIntel) {
  if (Array.isArray(raw)) {
    return raw
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        roundTitle: String(item.roundTitle || item.round || "Round"),
        focusAreas: Array.isArray(item.focusAreas)
          ? item.focusAreas.map(String)
          : typeof item.focusAreas === "string"
            ? [item.focusAreas]
            : [],
        whyItMatters: String(item.whyItMatters || item.whyThisMatters || "")
      }));
  }

  return generateRoundMapping(extractedSkills, companyIntel);
}

function normalizeSkillConfidenceMap(rawMap, extractedSkills) {
  const defaults = buildDefaultConfidenceMap(extractedSkills);
  const next = { ...defaults };

  if (rawMap && typeof rawMap === "object") {
    Object.keys(defaults).forEach((skill) => {
      const value = rawMap[skill];
      next[skill] = value === "know" ? "know" : "practice";
    });
  }

  return next;
}

function normalizeEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object") {
    throw new Error("Invalid entry");
  }

  const id = String(rawEntry.id || `analysis_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  const createdAt = new Date(rawEntry.createdAt || Date.now()).toISOString();
  const company = typeof rawEntry.company === "string" ? rawEntry.company : "";
  const role = typeof rawEntry.role === "string" ? rawEntry.role : "";
  const jdText = typeof rawEntry.jdText === "string" ? rawEntry.jdText : "";

  const extractedSkills = normalizeExtractedSkills(rawEntry.extractedSkills);
  const companyIntel = rawEntry.companyIntel || generateCompanyIntel(company, jdText, extractedSkills);
  const roundMapping = normalizeRoundMapping(rawEntry.roundMapping, extractedSkills, companyIntel);
  const checklist = normalizeChecklist(rawEntry.checklist, extractedSkills);
  const plan7Days = normalizePlan(rawEntry.plan7Days || rawEntry.plan, extractedSkills);
  const questions = Array.isArray(rawEntry.questions)
    ? rawEntry.questions.map(String).slice(0, 10)
    : generateQuestions(extractedSkills);

  const baseScore = Number.isFinite(rawEntry.baseScore)
    ? rawEntry.baseScore
    : Number.isFinite(rawEntry.baseReadinessScore)
      ? rawEntry.baseReadinessScore
      : Number.isFinite(rawEntry.readinessScore)
        ? rawEntry.readinessScore
        : computeReadinessScore({ extractedSkills, company, role, jdText });

  const skillConfidenceMap = normalizeSkillConfidenceMap(rawEntry.skillConfidenceMap, extractedSkills);
  const finalScore = Number.isFinite(rawEntry.finalScore)
    ? rawEntry.finalScore
    : Number.isFinite(rawEntry.readinessScore)
      ? rawEntry.readinessScore
      : calculateAdjustedReadinessScore(baseScore, skillConfidenceMap);

  const updatedAt = new Date(rawEntry.updatedAt || rawEntry.createdAt || Date.now()).toISOString();

  return {
    id,
    createdAt,
    company,
    role,
    jdText,
    extractedSkills,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore: Math.max(0, Math.min(100, Math.round(baseScore))),
    skillConfidenceMap,
    finalScore: Math.max(0, Math.min(100, Math.round(finalScore))),
    updatedAt,
    companyIntel
  };
}

function loadHistoryInternal() {
  let hadCorrupted = false;
  const entries = [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) {
      return { entries: [], hadCorrupted: true };
    }

    parsed.forEach((item) => {
      try {
        entries.push(normalizeEntry(item));
      } catch {
        hadCorrupted = true;
      }
    });
  } catch {
    return { entries: [], hadCorrupted: true };
  }

  return { entries, hadCorrupted };
}

function writeHistory(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function createAnalysisEntry({ company, role, jdText }) {
  const extractedSkills = extractSkills(jdText);
  const checklist = generateChecklist(extractedSkills);
  const plan7Days = generatePlan(extractedSkills);
  const questions = generateQuestions(extractedSkills);
  const companyIntel = generateCompanyIntel(company, jdText, extractedSkills);
  const roundMapping = generateRoundMapping(extractedSkills, companyIntel);
  const baseScore = computeReadinessScore({ extractedSkills, company, role, jdText });
  const skillConfidenceMap = buildDefaultConfidenceMap(extractedSkills);
  const finalScore = calculateAdjustedReadinessScore(baseScore, skillConfidenceMap);
  const now = new Date().toISOString();

  return {
    id: `analysis_${Date.now()}`,
    createdAt: now,
    company: (company || "").trim(),
    role: (role || "").trim(),
    jdText,
    extractedSkills,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore,
    skillConfidenceMap,
    finalScore,
    updatedAt: now,
    companyIntel
  };
}

export function getHistoryLoadInfo() {
  return loadHistoryInternal();
}

export function getHistory() {
  return loadHistoryInternal().entries;
}

export function saveToHistory(entry) {
  const normalized = normalizeEntry(entry);
  const { entries } = loadHistoryInternal();
  const next = [normalized, ...entries.filter((item) => item.id !== normalized.id)];
  writeHistory(next);
  localStorage.setItem(SELECTED_KEY, normalized.id);
  return next;
}

export function updateHistoryEntry(entryId, patch) {
  const { entries } = loadHistoryInternal();
  let updated = null;
  const now = new Date().toISOString();

  const next = entries.map((item) => {
    if (item.id !== entryId) return item;

    const candidate = {
      ...item,
      ...patch,
      updatedAt: now
    };

    const normalized = normalizeEntry(candidate);
    updated = normalized;
    return normalized;
  });

  writeHistory(next);
  return updated;
}

export function setSelectedAnalysisId(id) {
  localStorage.setItem(SELECTED_KEY, id);
}

export function getSelectedAnalysisId() {
  return localStorage.getItem(SELECTED_KEY);
}

export function getAnalysisById(id) {
  if (!id) return null;
  const { entries } = loadHistoryInternal();
  return entries.find((item) => item.id === id) || null;
}

export function getLatestAnalysis() {
  return loadHistoryInternal().entries[0] || null;
}