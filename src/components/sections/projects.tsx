"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import { Reveal, RevealStagger, RevealItem } from "@/components/reveal";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";

const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="section-spacing">
      <div className="section-container">
        <Reveal>
          <span className="section-label">Projects</span>
          <h2 className="section-title">Things I&rsquo;ve built.</h2>
          <p className="section-description">
            Selected projects spanning AI systems, full-stack applications, and civic
            technology.
          </p>
        </Reveal>

        {/* Filter chips */}
        <Reveal delay={0.1}>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              marginTop: "1.5rem",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                style={{
                  padding: "0.3rem 0.75rem",
                  fontSize: "0.78rem",
                  fontWeight: 500,
                  borderRadius: "999px",
                  border: "1px solid",
                  borderColor:
                    filter === tag ? "var(--accent)" : "var(--border)",
                  background:
                    filter === tag ? "var(--accent-subtle)" : "transparent",
                  color:
                    filter === tag ? "var(--accent)" : "var(--text-secondary)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Project cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="card"
                style={{
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                }}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                {/* Accent top bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: "var(--accent)",
                    opacity: expanded === i ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                />

                {/* Card header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "1rem",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.625rem",
                        marginBottom: "0.375rem",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "1.05rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                        }}
                      >
                        {project.title}
                      </h3>
                      <div style={{ display: "flex", gap: "0.375rem" }}>
                        {project.tags.map((tag) => (
                          <span key={tag} className="chip" style={{ fontSize: "0.65rem" }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--text-tertiary)",
                        fontWeight: 500,
                        marginBottom: "0.5rem",
                      }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.65,
                      }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <motion.div
                    animate={{ rotate: expanded === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      color: "var(--text-tertiary)",
                      flexShrink: 0,
                      marginTop: "0.25rem",
                    }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </div>

                {/* Expandable details */}
                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          marginTop: "1rem",
                          paddingTop: "1rem",
                          borderTop: "1px solid var(--border)",
                        }}
                      >
                        {/* Key highlights */}
                        <ul
                          style={{
                            listStyle: "none",
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.5rem",
                            marginBottom: "1rem",
                          }}
                        >
                          {project.bullets.map((bullet, j) => (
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
                                  background: "var(--accent)",
                                }}
                              />
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        {/* Tech stack */}
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.375rem",
                          }}
                        >
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="chip chip--neutral"
                              style={{ fontSize: "0.7rem" }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                        {((project as any).github || (project as any).demo) && (
                          <div
                            style={{
                              display: "flex",
                              gap: "1rem",
                              marginTop: "1.25rem",
                              paddingTop: "1.25rem",
                              borderTop: "1px dashed var(--border)",
                            }}
                          >
                            {(project as any).github && (
                              <a
                                href={(project as any).github}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.375rem",
                                  fontSize: "0.8rem",
                                  fontWeight: 500,
                                  color: "var(--text-secondary)",
                                  textDecoration: "none",
                                  transition: "color 0.2s ease",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                                  <path d="M9 18c-4.51 2-5-2-7-2" />
                                </svg>
                                GitHub
                              </a>
                            )}
                            {(project as any).demo && (
                              <a
                                href={(project as any).demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.375rem",
                                  fontSize: "0.8rem",
                                  fontWeight: 500,
                                  color: "var(--text-secondary)",
                                  textDecoration: "none",
                                  transition: "color 0.2s ease",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                              >
                                <ExternalLink size={14} />
                                Live Demo
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
