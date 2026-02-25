import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { RB_STEPS, getArtifact, isStepComplete } from "../../lib/rbFlow";

function RbProofPage() {
  const [lovableLink, setLovableLink] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [deployLink, setDeployLink] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const stepStatus = useMemo(
    () =>
      RB_STEPS.map((step, index) => ({
        ...step,
        stepNumber: index + 1,
        complete: isStepComplete(index + 1),
        artifact: getArtifact(index + 1)
      })),
    []
  );

  async function copyFinalSubmission() {
    const lines = [
      "AI Resume Builder - Build Track Proof",
      ...stepStatus.map(
        (item) =>
          `Step ${item.stepNumber} (${item.title}): ${item.complete ? "Done" : "Pending"} | Artifact: ${
            item.artifact || "N/A"
          }`
      ),
      `Lovable Link: ${lovableLink || "N/A"}`,
      `GitHub Link: ${githubLink || "N/A"}`,
      `Deploy Link: ${deployLink || "N/A"}`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      setCopyStatus("Final submission copied");
      window.setTimeout(() => setCopyStatus(""), 1500);
    } catch {
      setCopyStatus("Copy failed");
      window.setTimeout(() => setCopyStatus(""), 1500);
    }
  }

  return (
    <div className="rb-proof-page">
      <header className="rb-topbar">
        <p className="rb-title">AI Resume Builder</p>
        <p className="rb-progress">Project 3 - Proof</p>
        <span className="rb-status rb-status--in-progress">In Progress</span>
      </header>

      <section className="rb-context">
        <h1>Proof Submission</h1>
        <p>Review all 8 steps and submit final evidence links.</p>
      </section>

      <section className="rb-proof-grid">
        <article className="rb-card">
          <h2>Step Status</h2>
          <div className="rb-proof-list">
            {stepStatus.map((step) => (
              <p key={step.id}>
                {step.complete ? "☑" : "☐"} Step {step.stepNumber}: {step.title}
              </p>
            ))}
          </div>
          <Link to="/rb/01-problem" className="rb-btn rb-btn-outline">
            Back to Route Rail
          </Link>
        </article>

        <article className="rb-card">
          <h2>Final Links</h2>
          <label className="rb-label">
            Lovable link
            <input value={lovableLink} onChange={(event) => setLovableLink(event.target.value)} className="rb-input" />
          </label>
          <label className="rb-label">
            GitHub link
            <input value={githubLink} onChange={(event) => setGithubLink(event.target.value)} className="rb-input" />
          </label>
          <label className="rb-label">
            Deploy link
            <input value={deployLink} onChange={(event) => setDeployLink(event.target.value)} className="rb-input" />
          </label>
          <button type="button" onClick={copyFinalSubmission} className="rb-btn rb-btn-primary">
            Copy Final Submission
          </button>
          {copyStatus ? <p className="rb-note">{copyStatus}</p> : null}
        </article>
      </section>
    </div>
  );
}

export default RbProofPage;
