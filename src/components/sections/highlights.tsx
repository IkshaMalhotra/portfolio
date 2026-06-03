"use client";

import { highlights } from "@/data/portfolio";
import { RevealStagger, RevealItem } from "@/components/reveal";

export function Highlights() {
  return (
    <section
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-secondary)",
      }}
    >
      <div className="section-container" style={{ padding: "2.5rem 1.5rem" }}>
        <RevealStagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1rem",
          }}
        >
          {highlights.map((item, i) => (
            <RevealItem key={i}>
              <div
                style={{
                  textAlign: "center",
                  padding: "0.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {item.value}
                  {item.sublabel && (
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 400,
                        color: "var(--text-tertiary)",
                        marginLeft: "0.25rem",
                      }}
                    >
                      {item.sublabel}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-tertiary)",
                    marginTop: "0.25rem",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {item.label}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          div :global([style*="grid-template-columns"]) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
