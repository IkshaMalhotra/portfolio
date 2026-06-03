"use client";

import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { FileText, Download } from "lucide-react";

export function Resume() {
  return (
    <section className="section-spacing">
      <div className="section-container">
        <Reveal>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "3rem 2rem",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Subtle pattern */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: "linear-gradient(90deg, var(--accent), var(--accent-hover), var(--accent))",
                opacity: 0.6,
              }}
            />

            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "var(--radius-md)",
                background: "var(--accent-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
              }}
            >
              <FileText size={22} style={{ color: "var(--accent)" }} />
            </div>

            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "var(--text-primary)",
              }}
            >
              Full Resume
            </h2>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                maxWidth: 400,
                margin: "0 auto 1.5rem",
                lineHeight: 1.6,
              }}
            >
              A detailed overview of my education, experience, projects, and
              technical skills.
            </p>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              <Download size={15} />
              Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
