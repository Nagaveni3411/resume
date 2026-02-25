const TEST_CHECKLIST_KEY = "prp_test_checklist_v1";

export const TEST_ITEMS = [
  {
    id: "jd_required",
    label: "JD required validation works",
    hint: "Try submitting analysis with empty JD and confirm submission is blocked."
  },
  {
    id: "short_jd_warning",
    label: "Short JD warning shows for <200 chars",
    hint: "Paste fewer than 200 characters and confirm calm warning appears."
  },
  {
    id: "skills_grouping",
    label: "Skills extraction groups correctly",
    hint: "Use JD with React, SQL, AWS, DSA and verify skills appear in matching groups."
  },
  {
    id: "round_mapping_dynamic",
    label: "Round mapping changes based on company + skills",
    hint: "Compare Amazon + DSA vs startup + React/Node and verify mapping differs."
  },
  {
    id: "score_deterministic",
    label: "Score calculation is deterministic",
    hint: "Run same JD twice and verify identical base score."
  },
  {
    id: "toggle_live_score",
    label: "Skill toggles update score live",
    hint: "Toggle I know this / Need practice and verify score updates instantly."
  },
  {
    id: "refresh_persistence",
    label: "Changes persist after refresh",
    hint: "Refresh /results and verify confidence toggles and score remain."
  },
  {
    id: "history_stability",
    label: "History saves and loads correctly",
    hint: "Run analysis, open history, reopen the same entry and validate content."
  },
  {
    id: "export_content",
    label: "Export buttons copy the correct content",
    hint: "Use copy buttons and paste output into a text editor to verify sections."
  },
  {
    id: "no_console_errors",
    label: "No console errors on core pages",
    hint: "Open browser console and navigate /, /app/practice, /results, /history."
  }
];

function createDefaultState() {
  return TEST_ITEMS.reduce((acc, item) => {
    acc[item.id] = false;
    return acc;
  }, {});
}

export function getChecklistState() {
  try {
    const raw = localStorage.getItem(TEST_CHECKLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const defaults = createDefaultState();
    Object.keys(defaults).forEach((id) => {
      defaults[id] = Boolean(parsed[id]);
    });
    return defaults;
  } catch {
    return createDefaultState();
  }
}

export function saveChecklistState(state) {
  localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(state));
}

export function resetChecklistState() {
  const defaults = createDefaultState();
  saveChecklistState(defaults);
  return defaults;
}

export function getPassedCount(state) {
  return Object.values(state).filter(Boolean).length;
}

export function isShipUnlocked(state) {
  return getPassedCount(state) === TEST_ITEMS.length;
}
