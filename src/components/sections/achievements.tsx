"use client";

import { achievements } from "@/data/portfolio";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { Award, Trophy } from "lucide-react";

const icons = [Award, Trophy];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-spacing"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="section-container">
        <Reveal>
          <span className="section-label">Recognition</span>
          <h2 className="section-title">Achievements.</h2>
        </Reveal>

        <RevealStagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1rem",
            marginTop: "1.5rem",
          }}
        >
          {achievements.map((ach, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={i}>
                <div
                  className="card"
                  style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "var(--radius-sm)",
                      background: "var(--accent-subtle)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: "0.125rem",
                      }}
                    >
                      {ach.title}
                    </h3>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.72rem",
                        fontWeight: 500,
                        color: "var(--accent)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {ach.detail}
                    </div>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        lineHeight: 1.6,
                        color: "var(--text-secondary)",
                      }}
                    >
                      {ach.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>

      <style jsx global>{`
        @media (max-width: 640px) {
          #achievements + div,
          section[id="achievements"] [style*="grid-template-columns: repeat(2"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
