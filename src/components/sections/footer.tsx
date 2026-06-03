"use client";

import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div
        className="section-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div
          style={{
            fontSize: "0.78rem",
            color: "var(--text-tertiary)",
          }}
        >
          &copy; {new Date().getFullYear()} {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            fontSize: "0.78rem",
          }}
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--text-tertiary)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--text-tertiary)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            style={{
              color: "var(--text-tertiary)",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
