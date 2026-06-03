"use client";

import { about } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { GraduationCap, MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section-spacing">
      <div className="section-container">
        <Reveal>
          <span className="section-label">About</span>
          <h2 className="section-title">A bit of context.</h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "3rem",
            marginTop: "1.5rem",
          }}
          className="about-grid"
        >
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.75,
                    color: "var(--text-secondary)",
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                height: "fit-content",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <GraduationCap
                  size={16}
                  style={{ color: "var(--accent)", flexShrink: 0 }}
                />
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--text-tertiary)",
                  }}
                >
                  Education
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {about.education.degree}
                </div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {about.education.school}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "1rem",
                    fontSize: "0.78rem",
                    color: "var(--text-tertiary)",
                  }}
                >
                  <span>
                    <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                      {about.education.cgpa}
                    </strong>{" "}
                    CGPA
                  </span>
                  <span>
                    <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                      {about.education.graduation}
                    </strong>
                  </span>
                </div>
              </div>

              <hr className="divider" />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  fontSize: "0.82rem",
                  color: "var(--text-tertiary)",
                }}
              >
                <MapPin size={13} />
                Gurgaon, India
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
