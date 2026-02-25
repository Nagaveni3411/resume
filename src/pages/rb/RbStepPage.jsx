import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import RbStepLayout from "../../components/rb/RbStepLayout";
import { RB_STEPS, canAccessStep, getArtifact, getFirstIncompleteStepNumber, getStepNumberFromId, saveArtifact } from "../../lib/rbFlow";

function RbStepPage({ stepIdOverride = "" }) {
  const { stepId } = useParams();
  const navigate = useNavigate();
  const resolvedStepId = stepIdOverride || stepId;
  const stepNumber = useMemo(() => getStepNumberFromId(resolvedStepId), [resolvedStepId]);
  const step = RB_STEPS[stepNumber - 1];
  const [artifact, setArtifact] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (stepNumber > 0) {
      setArtifact(getArtifact(stepNumber));
    }
  }, [stepNumber]);

  if (!step) {
    return <Navigate to="/rb/01-problem" replace />;
  }

  if (!canAccessStep(stepNumber)) {
    const firstIncomplete = getFirstIncompleteStepNumber();
    const firstStepId = RB_STEPS[firstIncomplete - 1]?.id || RB_STEPS[0].id;
    return <Navigate to={`/rb/${firstStepId}`} replace />;
  }

  function saveCurrentArtifact() {
    saveArtifact(stepNumber, artifact);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  }

  function moveNext() {
    const currentStored = getArtifact(stepNumber);
    if (!currentStored.trim()) return;
    if (stepNumber >= RB_STEPS.length) {
      navigate("/rb/proof");
      return;
    }
    navigate(`/rb/${RB_STEPS[stepNumber].id}`);
  }

  const hasArtifact = Boolean(getArtifact(stepNumber).trim() || artifact.trim());

  return (
    <div>
      <RbStepLayout
        stepNumber={stepNumber}
        title={`Step ${stepNumber}: ${step.title}`}
        prompt={step.prompt}
        artifactValue={artifact}
        onArtifactChange={setArtifact}
        onSaveArtifact={saveCurrentArtifact}
      />

      <section className="rb-nav-gate">
        <button type="button" onClick={saveCurrentArtifact} className="rb-btn rb-btn-outline">
          Save
        </button>
        <button type="button" onClick={moveNext} className="rb-btn rb-btn-primary" disabled={!hasArtifact}>
          Next
        </button>
        {!hasArtifact ? <p className="rb-gate-text">Next is disabled until artifact is uploaded.</p> : null}
        {saved ? <p className="rb-gate-text">Artifact saved.</p> : null}
      </section>
    </div>
  );
}

export default RbStepPage;
