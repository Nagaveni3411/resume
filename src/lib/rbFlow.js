export const RB_STEPS = [
  { id: "01-problem", title: "Problem", prompt: "Define the candidate pain-point and expected resume outcome." },
  { id: "02-market", title: "Market", prompt: "Summarize market alternatives, positioning, and opportunity gap." },
  { id: "03-architecture", title: "Architecture", prompt: "Describe service boundaries, data flow, and deployment shape." },
  { id: "04-hld", title: "HLD", prompt: "Produce high-level system design including core modules and integrations." },
  { id: "05-lld", title: "LLD", prompt: "Detail component contracts, data models, and edge-case handling." },
  { id: "06-build", title: "Build", prompt: "Define implementation milestones, ownership, and release sequence." },
  { id: "07-test", title: "Test", prompt: "Specify test strategy, acceptance checks, and quality gates." },
  { id: "08-ship", title: "Ship", prompt: "Prepare launch criteria, rollback plan, and post-release monitoring." }
];

export function getArtifactKey(stepNumber) {
  return `rb_step_${stepNumber}_artifact`;
}

export function getStepNumberFromId(stepId) {
  return RB_STEPS.findIndex((step) => step.id === stepId) + 1;
}

export function getArtifact(stepNumber) {
  return localStorage.getItem(getArtifactKey(stepNumber)) || "";
}

export function saveArtifact(stepNumber, artifact) {
  localStorage.setItem(getArtifactKey(stepNumber), artifact);
}

export function isStepComplete(stepNumber) {
  return Boolean(getArtifact(stepNumber).trim());
}

export function getFirstIncompleteStepNumber() {
  for (let i = 1; i <= RB_STEPS.length; i += 1) {
    if (!isStepComplete(i)) return i;
  }
  return RB_STEPS.length;
}

export function canAccessStep(stepNumber) {
  if (stepNumber <= 1) return true;
  for (let i = 1; i < stepNumber; i += 1) {
    if (!isStepComplete(i)) return false;
  }
  return true;
}

export function getStatusLabel(stepNumber) {
  const completeCount = RB_STEPS.filter((_, index) => isStepComplete(index + 1)).length;
  if (completeCount === RB_STEPS.length) return "Shipped";
  if (isStepComplete(stepNumber)) return "Completed";
  if (completeCount > 0) return "In Progress";
  return "Not Started";
}
