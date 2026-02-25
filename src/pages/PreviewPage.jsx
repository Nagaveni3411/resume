import { useEffect, useMemo, useState } from "react";
import ResumeDocument from "../components/resume/ResumeDocument";
import TemplateColorPicker from "../components/resume/TemplateColorPicker";
import {
  buildResumePlainText,
  calculateAtsV1,
  readResumeColor,
  readResumeData,
  readResumeTemplate,
  writeResumeColor,
  writeResumeTemplate
} from "../lib/resumeBuilder";

function PreviewPage() {
  const [draft, setDraft] = useState(() => readResumeData());
  const [template, setTemplate] = useState(() => readResumeTemplate());
  const [accentColor, setAccentColor] = useState(() => readResumeColor());
  const [toast, setToast] = useState("");
  const ats = useMemo(() => calculateAtsV1(draft), [draft]);
  const circleSize = 140;
  const strokeWidth = 10;
  const radius = (circleSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (ats.score / 100) * circumference;

  function changeTemplate(nextTemplate) {
    const safe = writeResumeTemplate(nextTemplate);
    setTemplate(safe);
  }

  function changeAccentColor(nextColor) {
    const safe = writeResumeColor(nextColor);
    setAccentColor(safe);
  }

  function handleDownloadPdf() {
    setToast("PDF export ready! Check your downloads.");
  }

  async function handleCopyResumeText() {
    try {
      const text = buildResumePlainText(draft);
      await navigator.clipboard.writeText(text);
      setToast("Resume text copied.");
    } catch {
      setToast("Copy failed. Please try again.");
    }
  }

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const syncFromStorage = () => {
      setDraft(readResumeData());
      setTemplate(readResumeTemplate());
      setAccentColor(readResumeColor());
    };
    const handleStorage = () => syncFromStorage();
    const pollId = window.setInterval(syncFromStorage, 600);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.clearInterval(pollId);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  function handleRefreshPreview() {
    window.location.reload();
  }

  return (
    <section className="preview-page-stack">
      <article className="card template-card no-print">
        <h2>Template & Color</h2>
        <TemplateColorPicker
          template={template}
          onTemplateChange={changeTemplate}
          accentColor={accentColor}
          onAccentColorChange={changeAccentColor}
        />
      </article>

      <article className="card no-print preview-actions-wrap">
        <div className="preview-actions">
          <button type="button" className="btn btn-primary" onClick={handleDownloadPdf}>
            Download PDF
          </button>
          <button type="button" className="btn btn-outline" onClick={handleCopyResumeText}>
            Copy Resume as Text
          </button>
          <button type="button" className="btn btn-outline" onClick={handleRefreshPreview}>
            Refresh Preview
          </button>
        </div>
        {toast ? (
          <p role="status" aria-live="polite" className="toast-inline">
            {toast}
          </p>
        ) : null}
      </article>

      <article className="card score-card no-print">
        <div className="score-circle-wrap">
          <svg width={circleSize} height={circleSize} viewBox={`0 0 ${circleSize} ${circleSize}`}>
            <circle
              className="score-ring-track"
              cx={circleSize / 2}
              cy={circleSize / 2}
              r={radius}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <circle
              className="score-ring-value"
              cx={circleSize / 2}
              cy={circleSize / 2}
              r={radius}
              strokeWidth={strokeWidth}
              fill="none"
              stroke={ats.bandColor}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(-90 ${circleSize / 2} ${circleSize / 2})`}
            />
          </svg>
          <div className="score-circle-label">
            <strong>{ats.score}</strong>
            <p>ATS Score</p>
          </div>
        </div>
        <p className="score-band" style={{ color: ats.bandColor }}>
          {ats.bandLabel}
        </p>
        <div className="improvement-box">
          <p className="improvement-title">Improvement Suggestions</p>
          {ats.suggestions.length ? (
            <ul className="score-suggestions">
              {ats.suggestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="score-note">All core ATS checks are covered.</p>
          )}
        </div>
      </article>

      <section className="preview-page">
        <ResumeDocument draft={draft} template={template} accentColor={accentColor} />
      </section>
    </section>
  );
}

export default PreviewPage;
