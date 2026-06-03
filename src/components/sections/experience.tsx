"use client";

import { experiences } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="section-container">
        <Reveal>
          <span className="section-label">Experience</span>
          <h2 className="section-title">Where I&rsquo;ve worked.</h2>
          <p className="section-description">
            Professional experience across full-stack development and AI engineering.
          </p>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          {experiences.map((exp, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div
                className="card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "1rem",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "0.25rem",
                      }}
                    >
                      <Briefcase
                        size={14}
                        style={{ color: "var(--accent)", flexShrink: 0 }}
                      />
                      <h3
                        style={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                        }}
                      >
                        {exp.role}
                      </h3>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        paddingLeft: "1.375rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--text-secondary)",
                          fontWeight: 500,
                        }}
                      >
                        {exp.company}
                      </span>
                      <span className="chip" style={{ fontSize: "0.65rem", padding: "0.125rem 0.5rem" }}>
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      color: "var(--text-tertiary)",
                      fontWeight: 500,
                      flexShrink: 0,
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                    paddingLeft: "1.375rem",
                  }}
                >
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      style={{
                        fontSize: "0.85rem",
                        lineHeight: 1.65,
                        color: "var(--text-secondary)",
                        position: "relative",
                        paddingLeft: "0.875rem",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "0.6em",
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: "var(--border-strong)",
                        }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
