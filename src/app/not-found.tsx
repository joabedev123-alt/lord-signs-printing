import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell locale="en">
      <section
        style={{
          paddingBlock: "5rem",
          textAlign: "center",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            maxWidth: "600px",
          }}
        >
          <span className="eyebrow">404</span>
          <h1
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              color: "var(--color-navy)",
            }}
          >
            Page Not Found
          </h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            The page you are looking for is not available. Explore our services
            or request a quote directly.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
              marginTop: "0.5rem",
            }}
          >
            <Link href="/" className="btn btn-navy">
              Back to Home
            </Link>
            <Link href="/services" className="btn btn-secondary-light">
              Explore Services
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
