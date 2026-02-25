import { useMemo, useState } from "react";

const TEST_CHECKLIST_KEY = "resumeBuilderTestChecklist";
const TEST_ITEMS = [
  "All form sections save to localStorage",
  "Live preview updates in real-time",
  "Template switching preserves data",
  "Color theme persists after refresh",
  "ATS score calculates correctly",
  "Score updates live on edit",
  "Export buttons work (copy/download)",
  "Empty states handled gracefully",
  "Mobile responsive layout works",
  "No console errors on any page"
];

function readChecklist() {
  try {
    const raw = JSON.parse(localStorage.getItem(TEST_CHECKLIST_KEY) || "[]");
    if (!Array.isArray(raw)) return TEST_ITEMS.map(() => false);
    return TEST_ITEMS.map((_, index) => Boolean(raw[index]));
  } catch {
    return TEST_ITEMS.map(() => false);
  }
}

function ProofPage() {
  const [checks, setChecks] = useState(() => readChecklist());
  const passed = useMemo(() => checks.filter(Boolean).length, [checks]);

  function updateCheck(index, value) {
    const next = [...checks];
    next[index] = value;
    setChecks(next);
    localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(next));
  }

  return (
    <section className="proof-page card">
      <h1>Proof Artifacts</h1>
      <p>Placeholder for submission artifacts.</p>
      <div className="proof-grid">
        <label>
          Builder proof
          <input placeholder="Paste builder evidence link" />
        </label>
        <label>
          Preview proof
          <input placeholder="Paste preview evidence link" />
        </label>
        <label>
          Deploy proof
          <input placeholder="Paste deployment link" />
        </label>
      </div>

      <article className="proof-checklist">
        <p className="proof-checklist-title">Feature Test Checklist</p>
        <p className="proof-checklist-count">Tests Passed: {passed} / 10</p>
        <div className="proof-checklist-list">
          {TEST_ITEMS.map((item, index) => (
            <label key={item} className="proof-check-item">
              <input type="checkbox" checked={checks[index]} onChange={(e) => updateCheck(index, e.target.checked)} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </article>
    </section>
  );
}

export default ProofPage;
