"use client";

import { skillCategories } from "@/data/portfolio";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";

export function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="section-container">
        <Reveal>
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technical toolkit.</h2>
          <p className="section-description">
            Languages, frameworks, and tools I use regularly.
          </p>
        </Reveal>

        <RevealStagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          {skillCategories.map((cat) => (
            <RevealItem key={cat.category}>
              <div
                className="card"
                style={{
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--accent)",
                    marginBottom: "0.875rem",
                  }}
                >
                  {cat.category}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.375rem",
                  }}
                >
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="chip chip--neutral"
                      style={{
                        fontSize: "0.72rem",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
