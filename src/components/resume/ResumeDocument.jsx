import { Github, Link as LinkIcon } from "lucide-react";
import { SKILL_CATEGORIES } from "../../lib/resumeBuilder";

function ResumeDocument({ draft, template, accentColor, className = "" }) {
  const education = draft.education.filter((x) => x.institution.trim() || x.degree.trim() || x.year.trim());
  const experience = draft.experience.filter((x) => x.company.trim() || x.role.trim() || x.duration.trim() || x.details.trim());
  const projects = draft.projects.filter((x) => x.title.trim() || x.description.trim() || (x.techStack || []).length);
  const hasSkills = SKILL_CATEGORIES.some((cat) => draft.skillsByCategory[cat.key].length);
  const hasLinks = draft.links.github.trim() || draft.links.linkedin.trim();

  if (template === "Modern") {
    return (
      <article className={`resume-paper resume-paper-modern ${className}`} style={{ "--resume-accent": accentColor }}>
        <div className="resume-modern-grid">
          <aside className="resume-modern-sidebar">
            <h1>{draft.personal.name || "Full Name"}</h1>
            <p>{draft.personal.email || "email@example.com"}</p>
            <p>{draft.personal.phone || "+00 0000000000"}</p>
            <p>{draft.personal.location || "City, Country"}</p>

            {hasSkills ? (
              <section>
                <h2>Skills</h2>
                {SKILL_CATEGORIES.map((cat) =>
                  draft.skillsByCategory[cat.key].length ? (
                    <div key={`modern-${cat.key}`} className="skill-group-preview">
                      <p className="skill-group-title">{cat.label}</p>
                      <div className="chip-wrap chip-wrap-compact">
                        {draft.skillsByCategory[cat.key].map((skill) => (
                          <span key={`modern-${cat.key}-${skill}`} className="chip chip-small">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null
                )}
              </section>
            ) : null}

            {hasLinks ? (
              <section>
                <h2>Links</h2>
                {draft.links.github.trim() ? <p>GitHub: {draft.links.github}</p> : null}
                {draft.links.linkedin.trim() ? <p>LinkedIn: {draft.links.linkedin}</p> : null}
              </section>
            ) : null}
          </aside>

          <main className="resume-modern-main">
            {draft.summary.trim() ? (
              <section>
                <h2>Summary</h2>
                <p>{draft.summary}</p>
              </section>
            ) : null}

            {experience.length ? (
              <section>
                <h2>Experience</h2>
                {experience.map((item, index) => (
                  <p key={`modern-exp-${index}`}>
                    {[item.role, item.company].filter(Boolean).join(" at ")}
                    {item.duration ? ` (${item.duration})` : ""}
                    {item.details ? ` - ${item.details}` : ""}
                  </p>
                ))}
              </section>
            ) : null}

            {projects.length ? (
              <section>
                <h2>Projects</h2>
                <div className="project-preview-grid">
                  {projects.map((item, index) => (
                    <article key={`modern-proj-${index}`} className="project-preview-card">
                      <p className="project-preview-title">{item.title || "Project"}</p>
                      <p>{item.description}</p>
                      {(item.techStack || []).length ? (
                        <div className="chip-wrap chip-wrap-compact">
                          {item.techStack.map((skill) => (
                            <span key={`modern-chip-${index}-${skill}`} className="chip chip-small">
                              {skill}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <div className="project-links">
                        {item.liveUrl ? (
                          <a href={item.liveUrl} target="_blank" rel="noreferrer" aria-label="Live URL">
                            <LinkIcon size={14} />
                          </a>
                        ) : null}
                        {item.githubUrl ? (
                          <a href={item.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub URL">
                            <Github size={14} />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {education.length ? (
              <section>
                <h2>Education</h2>
                {education.map((item, index) => (
                  <p key={`modern-edu-${index}`}>
                    {[item.degree, item.institution].filter(Boolean).join(" - ")}
                    {item.year ? ` (${item.year})` : ""}
                  </p>
                ))}
              </section>
            ) : null}
          </main>
        </div>
      </article>
    );
  }

  return (
    <article className={`resume-paper resume-paper-${template.toLowerCase()} ${className}`} style={{ "--resume-accent": accentColor }}>
      <header>
        <h1>{draft.personal.name || "Full Name"}</h1>
        <p>
          {[draft.personal.email, draft.personal.phone, draft.personal.location].filter(Boolean).join(" | ") ||
            "email@example.com | +00 0000000000 | City, Country"}
        </p>
      </header>

      {draft.summary.trim() ? (
        <section>
          <h2>Summary</h2>
          <p>{draft.summary}</p>
        </section>
      ) : null}

      {education.length ? (
        <section>
          <h2>Education</h2>
          {education.map((item, index) => (
            <p key={`edu-${index}`}>
              {[item.degree, item.institution].filter(Boolean).join(" - ")}
              {item.year ? ` (${item.year})` : ""}
            </p>
          ))}
        </section>
      ) : null}

      {experience.length ? (
        <section>
          <h2>Experience</h2>
          {experience.map((item, index) => (
            <p key={`exp-${index}`}>
              {[item.role, item.company].filter(Boolean).join(" at ")}
              {item.duration ? ` (${item.duration})` : ""}
              {item.details ? ` - ${item.details}` : ""}
            </p>
          ))}
        </section>
      ) : null}

      {projects.length ? (
        <section>
          <h2>Projects</h2>
          <div className="project-preview-grid">
            {projects.map((item, index) => (
              <article key={`proj-${index}`} className="project-preview-card">
                <p className="project-preview-title">{item.title || "Project"}</p>
                <p>{item.description}</p>
                {(item.techStack || []).length ? (
                  <div className="chip-wrap chip-wrap-compact">
                    {item.techStack.map((skill) => (
                      <span key={`chip-${index}-${skill}`} className="chip chip-small">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="project-links">
                  {item.liveUrl ? (
                    <a href={item.liveUrl} target="_blank" rel="noreferrer" aria-label="Live URL">
                      <LinkIcon size={14} />
                    </a>
                  ) : null}
                  {item.githubUrl ? (
                    <a href={item.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub URL">
                      <Github size={14} />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {hasSkills ? (
        <section>
          <h2>Skills</h2>
          {SKILL_CATEGORIES.map((cat) =>
            draft.skillsByCategory[cat.key].length ? (
              <div key={`skills-${cat.key}`} className="skill-group-preview">
                <p className="skill-group-title">{cat.label}</p>
                <div className="chip-wrap chip-wrap-compact">
                  {draft.skillsByCategory[cat.key].map((skill) => (
                    <span key={`skill-${cat.key}-${skill}`} className="chip chip-small">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </section>
      ) : null}

      {hasLinks ? (
        <section>
          <h2>Links</h2>
          {draft.links.github.trim() ? <p>GitHub: {draft.links.github}</p> : null}
          {draft.links.linkedin.trim() ? <p>LinkedIn: {draft.links.linkedin}</p> : null}
        </section>
      ) : null}
    </article>
  );
}

export default ResumeDocument;
