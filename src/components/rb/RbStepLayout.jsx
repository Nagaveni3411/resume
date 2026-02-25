import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RB_STEPS, getStatusLabel } from "../../lib/rbFlow";

function RbStepLayout({ stepNumber, title, prompt, artifactValue, onArtifactChange, onSaveArtifact }) {
  const [copyMessage, setCopyMessage] = useState("");
  const navigate = useNavigate();
  const statusLabel = useMemo(() => getStatusLabel(stepNumber), [stepNumber, artifactValue]);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyMessage("Prompt copied");
      window.setTimeout(() => setCopyMessage(""), 1200);
    } catch {
      setCopyMessage("Copy failed");
      window.setTimeout(() => setCopyMessage(""), 1200);
    }
  }

  return (
    <div className="rb-shell">
      <header className="rb-topbar">
        <p className="rb-title">AI Resume Builder</p>
        <p className="rb-progress">Project 3 - Step {stepNumber} of 8</p>
        <span className={`rb-status rb-status--${statusLabel.toLowerCase().replace(" ", "-")}`}>{statusLabel}</span>
      </header>

      <section className="rb-context">
        <h1>{title}</h1>
        <p>Route rail and gated build workflow only. Product features are intentionally not implemented in this track.</p>
      </section>

      <main className="rb-workspace">
        <section className="rb-primary">
          <article className="rb-card">
            <h2>Step Artifact</h2>
            <p>Add a proof artifact to unlock the next step.</p>
            <label className="rb-label" htmlFor="artifact-input">
              Artifact upload / link / note
            </label>
            <textarea
              id="artifact-input"
              rows={8}
              value={artifactValue}
              onChange={(event) => onArtifactChange(event.target.value)}
              placeholder={`Store under rb_step_${stepNumber}_artifact`}
              className="rb-textarea"
            />
            <button type="button" onClick={onSaveArtifact} className="rb-btn rb-btn-primary">
              Save Artifact
            </button>
          </article>

          <article className="rb-card">
            <h2>Route Rail</h2>
            <div className="rb-rail">
              {RB_STEPS.map((step, index) => (
                <Link key={step.id} to={`/rb/${step.id}`} className={`rb-rail-link ${index + 1 === stepNumber ? "active" : ""}`}>
                  Step {index + 1}: {step.title}
                </Link>
              ))}
            </div>
          </article>
        </section>

        <aside className="rb-panel">
          <article className="rb-card">
            <h2>Copy This Into Lovable</h2>
            <textarea value={prompt} readOnly rows={7} className="rb-textarea rb-textarea-readonly" />
            <div className="rb-panel-actions">
              <button type="button" onClick={copyPrompt} className="rb-btn rb-btn-outline">
                Copy
              </button>
              <button type="button" className="rb-btn rb-btn-primary">
                Build in Lovable
              </button>
              <button type="button" className="rb-btn rb-btn-outline">
                It Worked
              </button>
              <button type="button" className="rb-btn rb-btn-outline">
                Error
              </button>
              <button type="button" onClick={() => navigate("/rb/proof")} className="rb-btn rb-btn-outline">
                Add Screenshot
              </button>
            </div>
            {copyMessage ? <p className="rb-note">{copyMessage}</p> : null}
          </article>
        </aside>
      </main>

      <footer className="rb-proof-footer">
        <div className="rb-proof-row">
          <span>{artifactValue.trim() ? "☑" : "☐"} UI Built</span>
          <span>{artifactValue.trim() ? "☑" : "☐"} Logic Working</span>
          <span>{artifactValue.trim() ? "☑" : "☐"} Test Passed</span>
          <span>{artifactValue.trim() ? "☑" : "☐"} Deployed</span>
        </div>
      </footer>
    </div>
  );
}

export default RbStepLayout;
