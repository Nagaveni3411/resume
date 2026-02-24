import { useState } from "react";
import { BarChart3, Code2, Video } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createAnalysisEntry, saveToHistory } from "../lib/analysis";

const features = [
  {
    title: "Practice Problems",
    description: "Solve role-based coding and aptitude questions daily.",
    icon: Code2
  },
  {
    title: "Mock Interviews",
    description: "Simulate technical and HR rounds with timed sessions.",
    icon: Video
  },
  {
    title: "Track Progress",
    description: "Monitor growth trends and identify skill gaps early.",
    icon: BarChart3
  }
];

function LandingPage() {
  const navigate = useNavigate();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jdText, setJdText] = useState("");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");

  function handleAnalyze(event) {
    event.preventDefault();
    if (!jdText.trim()) {
      setError("Paste job description text to run analysis.");
      return;
    }
    if (jdText.trim().length < 200) {
      setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
      setError("");
      return;
    }
    const entry = createAnalysisEntry({ company, role, jdText });
    saveToHistory(entry);
    setError("");
    setWarning("");
    navigate(`/results?id=${entry.id}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-20">
        <section className="mb-16 rounded-2xl border border-indigo-100 bg-white px-8 py-16 shadow-sm md:px-16">
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Ace Your Placement
          </h1>
          <p className="mb-10 max-w-2xl text-lg text-slate-600">
            Practice, assess, and prepare for your dream job
          </p>
          <Link
            to="/app/dashboard"
            className="inline-flex items-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Get Started
          </Link>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-indigo-100 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex rounded-lg bg-indigo-50 p-3 text-primary">
                <Icon size={20} />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">{title}</h2>
              <p className="text-sm text-slate-600">{description}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-2xl border border-indigo-100 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Quick JD Analysis</h2>
          <p className="mt-2 text-sm text-slate-600">Run instant analysis from Home with strict validation.</p>
          <form onSubmit={handleAnalyze} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Company (optional)"
                className="w-full rounded-lg border border-indigo-100 px-4 py-2.5 text-sm outline-none ring-primary transition focus:ring-2"
              />
              <input
                type="text"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Role (optional)"
                className="w-full rounded-lg border border-indigo-100 px-4 py-2.5 text-sm outline-none ring-primary transition focus:ring-2"
              />
            </div>
            <textarea
              rows={8}
              required
              value={jdText}
              onChange={(event) => setJdText(event.target.value)}
              placeholder="Paste full JD text here..."
              className="w-full rounded-lg border border-indigo-100 px-4 py-3 text-sm outline-none ring-primary transition focus:ring-2"
            />
            {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
            {warning ? <p className="text-sm font-medium text-amber-700">{warning}</p> : null}
            <button
              type="submit"
              className="inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Analyze from Home
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-indigo-100 bg-white py-5 text-center text-sm text-slate-500">
        (c) {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
