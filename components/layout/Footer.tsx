import { GitBranch, Link2, Mail, X, Zap } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "AI SaaS Development", href: "/services" },
    { label: "Full-Stack Web Apps", href: "/services" },
    { label: "Marketplace Platforms", href: "/services" },
    { label: "CRM & Internal Tools", href: "/services" },
    { label: "DevOps & Deployment", href: "/services" },
    { label: "UI/UX Engineering", href: "/services" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Start a Project", href: "/contact" },
    { label: "Our Process", href: "/#process" },
    { label: "Tech Stack", href: "/#stack" },
  ],
};

const socials = [
  { icon: GitBranch, href: "#", label: "GitHub" },
  { icon: Link2, href: "#", label: "LinkedIn" },
  { icon: X, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@vectorforge.studio", label: "Email" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#09090b", borderTop: "1px solid rgba(39,39,42,0.5)" }}>
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
        {/* Main grid */}
        <div style={{ padding: "64px 0 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "40px" }}>
          {/* Brand */}
          <div style={{ gridColumn: "span 2" }}>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", marginBottom: "16px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Zap style={{ width: "16px", height: "16px", color: "white" }} />
              </div>
              <span style={{ fontWeight: 600, fontSize: "14px", color: "white" }}>
                VectorForge<span style={{ color: "#a78bfa" }}> Studio</span>
              </span>
            </Link>
            <p style={{ color: "#71717a", fontSize: "13px", lineHeight: "1.65", maxWidth: "220px", marginBottom: "20px" }}>
              We build AI-powered web products that scale. From idea to production — fast, reliable, and beautifully crafted.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: "34px", height: "34px", borderRadius: "8px",
                    background: "rgba(39,39,42,0.6)", border: "1px solid rgba(63,63,70,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#71717a", textDecoration: "none", transition: "color 0.2s, background 0.2s",
                  }}
                >
                  <Icon style={{ width: "14px", height: "14px" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 style={{ color: "white", fontSize: "13px", fontWeight: 600, marginBottom: "16px", letterSpacing: "0.01em" }}>
                {title}
              </h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{ color: "#71717a", fontSize: "13px", textDecoration: "none", transition: "color 0.2s" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          padding: "20px 0",
          borderTop: "1px solid rgba(39,39,42,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <p style={{ color: "#52525b", fontSize: "12px" }}>
            © {new Date().getFullYear()} VectorForge Studio. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <Link key={t} href="#" style={{ color: "#52525b", fontSize: "12px", textDecoration: "none" }}>
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
