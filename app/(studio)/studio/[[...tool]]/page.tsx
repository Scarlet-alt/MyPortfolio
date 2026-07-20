import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";

// next-sanity provides Studio metadata including `robots: noindex`.
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  // Fail clearly with a local-config message rather than mounting the Studio
  // against a placeholder project (which would show Sanity's confusing
  // "you are not a member of this project" error).
  if (!isSanityConfigured) {
    return <StudioNotConfigured />;
  }
  return <NextStudio config={config} />;
}

function StudioNotConfigured() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#FCFBF8",
        color: "#1A1815",
        fontFamily:
          "var(--font-sans), system-ui, -apple-system, Segoe UI, sans-serif",
        padding: "24px",
      }}
    >
      <div style={{ maxWidth: 560, textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#C4881A",
          }}
        >
          Sanity Studio
        </div>
        <h1
          style={{
            margin: "12px 0 8px",
            fontSize: 26,
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          Add your Sanity project ID to continue
        </h1>
        <p style={{ margin: "0 0 20px", color: "#6B6560", lineHeight: 1.6 }}>
          The Studio is installed but not yet connected to a Sanity project.
          Create a project in your own Sanity account, then set the project ID
          in a <code>.env.local</code> file and restart the dev server.
        </p>
        <pre
          style={{
            textAlign: "left",
            background: "#FFFFFF",
            border: "1px solid #EAE6DF",
            borderRadius: 12,
            padding: "16px 18px",
            fontSize: 13,
            lineHeight: 1.7,
            overflowX: "auto",
            color: "#1A1815",
          }}
        >
          {`# .env.local
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01`}
        </pre>
        <p style={{ marginTop: 16, fontSize: 13, color: "#6B6560" }}>
          Create a project at{" "}
          <a
            href="https://www.sanity.io/manage"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#C4881A", fontWeight: 600 }}
          >
            sanity.io/manage
          </a>
          . Environment variables only reload after a server restart.
        </p>
      </div>
    </div>
  );
}
