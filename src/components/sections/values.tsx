"use client";

import { values } from "@/data/portfolio";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { Lightbulb, Users, Layers, Cpu } from "lucide-react";

const icons = [Cpu, Lightbulb, Layers, Users];

export function Values() {
  return (
    <section className="section-spacing">
      <div className="section-container">
        <Reveal>
          <span className="section-label">What I care about</span>
          <h2 className="section-title">How I think about engineering.</h2>
          <p className="section-description">
            The principles that guide how I approach building software.
          </p>
        </Reveal>

        <RevealStagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          {values.map((val, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={i}>
                <div
                  className="card"
                  style={{
                    height: "100%",
                    display: "flex",
                    gap: "0.875rem",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "var(--radius-sm)",
                      background: "var(--accent-subtle)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={15} style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: "0.375rem",
                      }}
                    >
                      {val.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.83rem",
                        lineHeight: 1.65,
                        color: "var(--text-secondary)",
                      }}
                    >
                      {val.description}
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
          #values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
