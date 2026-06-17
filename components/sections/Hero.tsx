"use client";

import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const trustSignals = ["Next.js", "TypeScript", "PostgreSQL", "OpenAI", "Vercel", "Docker"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-40 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <Badge>
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
            Accepting projects for Q3 2026
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-display-xl mb-6 max-w-3xl text-white"
        >
          We build <span className="gradient-text">AI&#8209;powered</span>
          <br />
          web products that scale
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-body-lg mb-10 max-w-2xl"
        >
          VectorForge Studio builds SaaS platforms, AI tools, marketplaces, CRM systems,
          dashboards, automation systems, and high-converting websites for modern businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mb-14 flex flex-wrap gap-3"
        >
          <Button href="/contact">
            Start a Project <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/case-studies" variant="secondary">
            View Case Studies
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {trustSignals.map((tech) => (
            <span key={tech} className="flex items-center gap-1.5 text-sm text-zinc-500">
              <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-brand-500/70" />
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
