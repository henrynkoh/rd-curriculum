"use client";

import { FormEvent, useMemo, useState } from "react";
import { curriculum, runInquiry } from "@/lib/curriculum";

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "inquiry", label: "Inquiry Mode" },
  { id: "results", label: "Selected Results" },
  { id: "curriculum", label: "Full Curriculum" },
  { id: "launch-kit", label: "Launch Kit" },
];

export default function Home() {
  const [inquiry, setInquiry] = useState("");
  const [submittedInquiry, setSubmittedInquiry] = useState("");

  const inquiryResults = useMemo(() => {
    if (!submittedInquiry.trim()) {
      return [];
    }
    return runInquiry(submittedInquiry);
  }, [submittedInquiry]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedInquiry(inquiry);
    window.location.hash = "results";
  }

  return (
    <>
      <main className="landing-grid">
        <aside className="sidebar card">
          <h2>Navigate</h2>
          <p className="note">Use section links for quick scrolling.</p>
          <nav className="scroll-nav" aria-label="Page sections">
            {sectionLinks.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="page">
          <section className="hero card gradient-card" id="overview">
            <p className="pill">Interactive Scripture Explorer</p>
            <h1>Kingdom Gospel vs Grace Gospel Curriculum Explorer</h1>
            <p>
              A modern, visual landing page for inquiry-first KJV study. Enter
              any topic and compare how meaning and emphasis can shift between
              kingdom gospel and grace gospel contexts.
            </p>
          </section>

          <section className="card" id="features">
            <h2>Modern Feature Highlights</h2>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>Smart Inquiry Input</h3>
                <p>
                  Free-text prompt mode that ranks the best-fit categories for
                  your question.
                </p>
              </article>
              <article className="feature-card">
                <h3>Dual-Lens Verse View</h3>
                <p>
                  Kingdom and grace KJV references shown side-by-side for faster
                  contextual comparison.
                </p>
              </article>
              <article className="feature-card">
                <h3>Complete Curriculum Base</h3>
                <p>
                  Essential themes, messages, and references are visible in one
                  unified scroll experience.
                </p>
              </article>
              <article className="feature-card">
                <h3>Launch-Ready Documentation</h3>
                <p>
                  Includes manual, tutorial, quickstarter, and multi-platform
                  marketing content.
                </p>
              </article>
            </div>
          </section>

          <section className="card" id="inquiry">
            <h2>Inquiry Mode</h2>
            <form onSubmit={onSubmit} className="form">
              <textarea
                value={inquiry}
                onChange={(event) => setInquiry(event.target.value)}
                placeholder="Example: Show verses about repentance and mission in both gospel lenses."
                rows={5}
                required
              />
              <button type="submit">Analyze Inquiry</button>
            </form>
          </section>

          <section className="card" id="results">
            <h2>Selected Results</h2>
            {!submittedInquiry && (
              <p className="note">
                Submit an inquiry to see matched categories and suggested KJV
                verses.
              </p>
            )}
            {submittedInquiry && (
              <div className="stack">
                <p className="note">
                  Results for &quot;{submittedInquiry}&quot;
                </p>
                <p className="note">
                  Found {inquiryResults.length} ranked category result(s) for this inquiry.
                </p>
                {inquiryResults.map((result) => (
                  <article key={result.category.id} className="result">
                    <h3>{result.category.title}</h3>
                    <p>{result.category.essentialIdea}</p>
                    <p className="note">{result.explanation}</p>
                    <div className="columns">
                      <div>
                        <h4>Kingdom Gospel (KJV)</h4>
                        <ul>
                          {result.category.kingdom.map((verse) => (
                            <li key={verse.reference}>
                              <strong>{verse.reference}</strong>: {verse.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4>Grace Gospel (KJV)</h4>
                        <ul>
                          {result.category.grace.map((verse) => (
                            <li key={verse.reference}>
                              <strong>{verse.reference}</strong>: {verse.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="card" id="curriculum">
            <h2>Complete Curriculum (Essential Ideas)</h2>
            <div className="stack">
              {curriculum.map((category) => (
                <article key={category.id} className="result">
                  <h3>{category.title}</h3>
                  <p>{category.essentialIdea}</p>
                  <p className="note">
                    Kingdom references:{" "}
                    {category.kingdom.map((v) => v.reference).join(", ")}
                  </p>
                  <p className="note">
                    Grace references:{" "}
                    {category.grace.map((v) => v.reference).join(", ")}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="card" id="launch-kit">
            <h2>Launch Kit Included</h2>
            <div className="feature-grid">
              <article className="feature-card">
                <h3>README + Manual</h3>
                <p>
                  Structured documentation for product context and operational
                  usage.
                </p>
              </article>
              <article className="feature-card">
                <h3>Tutorial + Quickstarter</h3>
                <p>
                  Step-by-step and fast-start onboarding for users and admins.
                </p>
              </article>
              <article className="feature-card">
                <h3>Marketing Assets</h3>
                <p>
                  Platform-ready ads for social, blog, newsletter, and email
                  campaigns.
                </p>
              </article>
            </div>
          </section>
        </div>
      </main>

      <a
        className="floating-github"
        href="https://github.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        View on GitHub
      </a>
    </>
  );
}
