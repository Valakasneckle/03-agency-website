"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.3s ease, border-color 0.3s ease",
        background: scrolled ? "rgba(9,9,11,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(39,39,42,0.5)" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: "80rem",
          margin: "0 auto",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "10px",
            background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap style={{ width: "16px", height: "16px", color: "white" }} />
          </div>
          <span style={{ fontWeight: 600, fontSize: "14px", color: "white", letterSpacing: "-0.01em" }}>
            VectorForge<span style={{ color: "#a78bfa" }}> Studio</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "none", alignItems: "center", gap: "2px" }} className="md-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                color: pathname === link.href ? "white" : "#a1a1aa",
                background: pathname === link.href ? "rgba(39,39,42,0.8)" : "transparent",
                transition: "color 0.2s, background 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "none" }} className="md-cta">
          <Link
            href="/contact"
            style={{
              padding: "8px 18px",
              borderRadius: "10px",
              background: "#7c3aed",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "background 0.2s",
            }}
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#a1a1aa",
          }}
          aria-label="Toggle menu"
        >
          {isOpen ? <X style={{ width: "20px", height: "20px" }} /> : <Menu style={{ width: "20px", height: "20px" }} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              overflow: "hidden",
              borderTop: "1px solid rgba(39,39,42,0.5)",
              background: "rgba(9,9,11,0.96)",
              backdropFilter: "blur(16px)",
            }}
          >
            <div style={{ padding: "12px 16px 16px" }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: 500,
                    textDecoration: "none",
                    color: pathname === link.href ? "white" : "#a1a1aa",
                    background: pathname === link.href ? "rgba(39,39,42,0.8)" : "transparent",
                    marginBottom: "2px",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <div style={{ borderTop: "1px solid rgba(39,39,42,0.5)", paddingTop: "12px", marginTop: "8px" }}>
                <Link
                  href="/contact"
                  style={{
                    display: "block",
                    textAlign: "center",
                    padding: "12px",
                    borderRadius: "10px",
                    background: "#7c3aed",
                    color: "white",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline responsive style for desktop nav */}
      <style>{`
        @media (min-width: 768px) {
          .md-nav { display: flex !important; }
          .md-cta { display: block !important; }
          header button[aria-label="Toggle menu"] { display: none !important; }
        }
      `}</style>
    </header>
  );
}
