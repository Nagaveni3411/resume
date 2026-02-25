import { useMemo, useState } from "react";
import {
  calculateAtsV1,
  createEmptyResumeData,
  emptyEducation,
  emptyExperience,
  emptyProject,
  getBulletGuidance,
  getTopImprovements,
  readResumeColor,
  readResumeData,
  readResumeTemplate,
  sampleResumeData,
  SKILL_CATEGORIES,
  writeResumeColor,
  writeResumeData,
  writeResumeTemplate
} from "../lib/resumeBuilder";
import ResumeDocument from "../components/resume/ResumeDocument";
import TemplateColorPicker from "../components/resume/TemplateColorPicker";

const suggestedSkills = {
  technical: ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"],
  soft: ["Team Leadership", "Problem Solving"],
  tools: ["Git", "Docker", "AWS"]
};

function BuilderPage() {
  const [draft, setDraft] = useState(() => readResumeData() || createEmptyResumeData());
  const [template, setTemplate] = useState(() => readResumeTemplate());
  const [accentColor, setAccentColor] = useState(() => readResumeColor());
  const [skillInputs, setSkillInputs] = useState({ technical: "", soft: "", tools: "" });
  const [projectTechInputs, setProjectTechInputs] = useState({});
  const [openProjects, setOpenProjects] = useState({});
  const [suggesting, setSuggesting] = useState(false);

  function updateDraft(next) {
    setDraft(next);
    writeResumeData(next);
  }

  function updatePersonal(key, value) {
    updateDraft({ ...draft, personal: { ...draft.personal, [key]: value } });
  }

  function updateLinks(key, value) {
    updateDraft({ ...draft, links: { ...draft.links, [key]: value } });
  }

  function updateArraySection(section, index, key, value) {
    const copy = [...draft[section]];
    copy[index] = { ...copy[index], [key]: value };
    updateDraft({ ...draft, [section]: copy });
  }

  function loadSample() {
    updateDraft(sampleResumeData);
  }

  function changeTemplate(nextTemplate) {
    const safe = writeResumeTemplate(nextTemplate);
    setTemplate(safe);
  }

  function changeAccentColor(nextColor) {
    const safe = writeResumeColor(nextColor);
    setAccentColor(safe);
  }

  function addEducation() {
    updateDraft({ ...draft, education: [...draft.education, { ...emptyEducation }] });
  }

  function addExperience() {
    updateDraft({ ...draft, experience: [...draft.experience, { ...emptyExperience }] });
  }

  function addProject() {
    const index = draft.projects.length;
    updateDraft({ ...draft, projects: [...draft.projects, { ...emptyProject }] });
    setOpenProjects((prev) => ({ ...prev, [index]: true }));
  }

  function removeProject(index) {
    const copy = [...draft.projects];
    copy.splice(index, 1);
    updateDraft({ ...draft, projects: copy.length ? copy : [{ ...emptyProject }] });
  }

  function toggleProject(index) {
    setOpenProjects((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  function addSkillToCategory(category, rawValue) {
    const value = (rawValue || "").trim();
    if (!value) return;
    if (draft.skillsByCategory[category].some((item) => item.toLowerCase() === value.toLowerCase())) return;
    updateDraft({
      ...draft,
      skillsByCategory: {
        ...draft.skillsByCategory,
        [category]: [...draft.skillsByCategory[category], value]
      }
    });
  }

  function removeSkillFromCategory(category, skill) {
    updateDraft({
      ...draft,
      skillsByCategory: {
        ...draft.skillsByCategory,
        [category]: draft.skillsByCategory[category].filter((item) => item !== skill)
      }
    });
  }

  function handleSkillKeyDown(category, event) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addSkillToCategory(category, skillInputs[category]);
    setSkillInputs((prev) => ({ ...prev, [category]: "" }));
  }

  function addProjectTech(index, rawValue) {
    const value = (rawValue || "").trim();
    if (!value) return;
    const existing = draft.projects[index].techStack || [];
    if (existing.some((item) => item.toLowerCase() === value.toLowerCase())) return;
    updateArraySection("projects", index, "techStack", [...existing, value]);
  }

  function removeProjectTech(index, skill) {
    const next = (draft.projects[index].techStack || []).filter((item) => item !== skill);
    updateArraySection("projects", index, "techStack", next);
  }

  function handleProjectTechKeyDown(index, event) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addProjectTech(index, projectTechInputs[index] || "");
    setProjectTechInputs((prev) => ({ ...prev, [index]: "" }));
  }

  function suggestSkills() {
    setSuggesting(true);
    window.setTimeout(() => {
      const next = {
        ...draft,
        skillsByCategory: {
          technical: Array.from(new Set([...draft.skillsByCategory.technical, ...suggestedSkills.technical])),
          soft: Array.from(new Set([...draft.skillsByCategory.soft, ...suggestedSkills.soft])),
          tools: Array.from(new Set([...draft.skillsByCategory.tools, ...suggestedSkills.tools]))
        }
      };
      updateDraft(next);
      setSuggesting(false);
    }, 1000);
  }

  const ats = useMemo(() => calculateAtsV1(draft), [draft]);
  const improvements = useMemo(() => getTopImprovements(draft), [draft]);

  return (
    <section className="builder-grid">
      <section className="builder-left card">
        <div className="section-headline">
          <h1>Resume Builder</h1>
          <button type="button" onClick={loadSample} className="btn btn-outline">
            Load Sample Data
          </button>
        </div>

        <article className="form-block">
          <h2>Personal Info</h2>
          <div className="form-grid">
            <input placeholder="Name" value={draft.personal.name} onChange={(e) => updatePersonal("name", e.target.value)} />
            <input placeholder="Email" value={draft.personal.email} onChange={(e) => updatePersonal("email", e.target.value)} />
            <input placeholder="Phone" value={draft.personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} />
            <input
              placeholder="Location"
              value={draft.personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
            />
          </div>
        </article>

        <article className="form-block">
          <h2>Summary</h2>
          <textarea rows={5} value={draft.summary} onChange={(e) => updateDraft({ ...draft, summary: e.target.value })} />
        </article>

        <article className="form-block">
          <h2>Education</h2>
          {draft.education.map((item, index) => (
            <div key={`edu-${index}`} className="stack-row">
              <input
                placeholder="Institution"
                value={item.institution}
                onChange={(e) => updateArraySection("education", index, "institution", e.target.value)}
              />
              <input placeholder="Degree" value={item.degree} onChange={(e) => updateArraySection("education", index, "degree", e.target.value)} />
              <input placeholder="Year" value={item.year} onChange={(e) => updateArraySection("education", index, "year", e.target.value)} />
            </div>
          ))}
          <button type="button" onClick={addEducation} className="btn btn-outline">
            Add Education
          </button>
        </article>

        <article className="form-block">
          <h2>Experience</h2>
          {draft.experience.map((item, index) => {
            const bulletHints = getBulletGuidance(item.details);
            return (
              <div key={`exp-${index}`} className="stack-row">
                <input placeholder="Company" value={item.company} onChange={(e) => updateArraySection("experience", index, "company", e.target.value)} />
                <input placeholder="Role" value={item.role} onChange={(e) => updateArraySection("experience", index, "role", e.target.value)} />
                <input
                  placeholder="Duration"
                  value={item.duration}
                  onChange={(e) => updateArraySection("experience", index, "duration", e.target.value)}
                />
                <textarea
                  rows={4}
                  placeholder="Bullet points (one per line)"
                  value={item.details}
                  onChange={(e) => updateArraySection("experience", index, "details", e.target.value)}
                />
                {bulletHints.map((hint, hintIndex) => (
                  <div key={`exp-hint-${index}-${hintIndex}`} className="bullet-hint-row">
                    {hint.needsActionVerb ? <p>Start with a strong action verb.</p> : null}
                    {hint.needsNumbers ? <p>Add measurable impact (numbers).</p> : null}
                  </div>
                ))}
              </div>
            );
          })}
          <button type="button" onClick={addExperience} className="btn btn-outline">
            Add Experience
          </button>
        </article>

        <article className="form-block">
          <div className="section-headline section-headline-tight">
            <h2>Skills</h2>
            <button type="button" onClick={suggestSkills} className="btn btn-outline" disabled={suggesting}>
              {suggesting ? "Suggesting..." : "? Suggest Skills"}
            </button>
          </div>

          {SKILL_CATEGORIES.map((category) => (
            <div key={category.key} className="stack-row">
              <p className="category-title">
                {category.label} ({draft.skillsByCategory[category.key].length})
              </p>
              <div className="chip-wrap">
                {draft.skillsByCategory[category.key].map((skill) => (
                  <span key={`${category.key}-${skill}`} className="chip">
                    {skill}
                    <button type="button" onClick={() => removeSkillFromCategory(category.key, skill)}>
                      X
                    </button>
                  </span>
                ))}
              </div>
              <input
                placeholder={`Add ${category.label}`}
                value={skillInputs[category.key]}
                onChange={(e) => setSkillInputs((prev) => ({ ...prev, [category.key]: e.target.value }))}
                onKeyDown={(e) => handleSkillKeyDown(category.key, e)}
              />
            </div>
          ))}
        </article>

        <article className="form-block">
          <div className="section-headline section-headline-tight">
            <h2>Projects</h2>
            <button type="button" onClick={addProject} className="btn btn-outline">
              Add Project
            </button>
          </div>

          {draft.projects.map((project, index) => {
            const isOpen = openProjects[index] ?? true;
            const bulletHints = getBulletGuidance(project.description);
            return (
              <div key={`proj-${index}`} className="project-item">
                <button type="button" className="project-header" onClick={() => toggleProject(index)}>
                  <span>{project.title.trim() || `Untitled Project ${index + 1}`}</span>
                  <span>{isOpen ? "-" : "+"}</span>
                </button>

                {isOpen ? (
                  <div className="stack-row">
                    <input
                      placeholder="Project Title"
                      value={project.title}
                      onChange={(e) => updateArraySection("projects", index, "title", e.target.value)}
                    />
                    <textarea
                      rows={4}
                      maxLength={200}
                      placeholder="Description (max 200 chars)"
                      value={project.description}
                      onChange={(e) => updateArraySection("projects", index, "description", e.target.value)}
                    />
                    <p className="char-counter">{project.description.length}/200</p>

                    <div className="chip-wrap">
                      {(project.techStack || []).map((skill) => (
                        <span key={`tech-${index}-${skill}`} className="chip">
                          {skill}
                          <button type="button" onClick={() => removeProjectTech(index, skill)}>
                            X
                          </button>
                        </span>
                      ))}
                    </div>
                    <input
                      placeholder="Add Tech Stack (press Enter)"
                      value={projectTechInputs[index] || ""}
                      onChange={(e) => setProjectTechInputs((prev) => ({ ...prev, [index]: e.target.value }))}
                      onKeyDown={(e) => handleProjectTechKeyDown(index, e)}
                    />

                    <input
                      placeholder="Live URL (optional)"
                      value={project.liveUrl}
                      onChange={(e) => updateArraySection("projects", index, "liveUrl", e.target.value)}
                    />
                    <input
                      placeholder="GitHub URL (optional)"
                      value={project.githubUrl}
                      onChange={(e) => updateArraySection("projects", index, "githubUrl", e.target.value)}
                    />

                    {bulletHints.map((hint, hintIndex) => (
                      <div key={`proj-hint-${index}-${hintIndex}`} className="bullet-hint-row">
                        {hint.needsActionVerb ? <p>Start with a strong action verb.</p> : null}
                        {hint.needsNumbers ? <p>Add measurable impact (numbers).</p> : null}
                      </div>
                    ))}

                    <button type="button" onClick={() => removeProject(index)} className="btn btn-outline delete-btn">
                      Delete Project
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </article>

        <article className="form-block">
          <h2>Links</h2>
          <div className="form-grid">
            <input placeholder="GitHub" value={draft.links.github} onChange={(e) => updateLinks("github", e.target.value)} />
            <input placeholder="LinkedIn" value={draft.links.linkedin} onChange={(e) => updateLinks("linkedin", e.target.value)} />
          </div>
        </article>
      </section>

      <aside className="builder-right card">
        <h2>Live Preview</h2>

        <TemplateColorPicker
          template={template}
          onTemplateChange={changeTemplate}
          accentColor={accentColor}
          onAccentColorChange={changeAccentColor}
        />

        <article className="score-box">
          <div className="score-head">
            <p>ATS Readiness Score</p>
            <strong>{ats.score}/100</strong>
          </div>
          <div className="score-meter">
            <span style={{ width: `${ats.score}%` }} />
          </div>

          <div className="improvement-box">
            <p className="improvement-title">Top 3 Improvements</p>
            {improvements.length ? (
              <ul className="score-suggestions">
                {improvements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="score-note">No major gaps detected for ATS v1 rules.</p>
            )}
          </div>
        </article>

        <ResumeDocument draft={draft} template={template} accentColor={accentColor} className={`preview-shell preview-shell-${template.toLowerCase()}`} />
      </aside>
    </section>
  );
}

export default BuilderPage;