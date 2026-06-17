"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

const projectTypes = [
  "Landing Page",
  "SaaS Platform",
  "Dashboard",
  "Marketplace",
  "E-commerce",
  "AI Integration",
  "Custom Web App",
];

const budgets = ["$1k–$3k", "$3k–$5k", "$5k–$10k", "$10k+"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Invalid email";
    if (!form.projectType) nextErrors.projectType = "Select a project type";
    if (!form.budget) nextErrors.budget = "Select a budget range";
    if (!form.message.trim()) nextErrors.message = "Please describe your project";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const updateField = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
        </div>
        <h3 className="mb-3 text-2xl font-bold text-white">Message received</h3>
        <p className="max-w-sm leading-relaxed text-zinc-400">
          We&apos;ll review your project brief and get back to you within 24 hours with a
          scoping outline and a call invite.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Input
          label="Name *"
          placeholder="Your full name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          error={errors.name}
        />
        <Input
          label="Email *"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          error={errors.email}
        />
      </div>

      <Input
        label="Company"
        placeholder="Acme Inc."
        value={form.company}
        onChange={(event) => updateField("company", event.target.value)}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Select
          label="Project Type *"
          placeholder="Select type..."
          value={form.projectType}
          onChange={(event) => updateField("projectType", event.target.value)}
          options={projectTypes.map((type) => ({ value: type, label: type }))}
          error={errors.projectType}
        />
        <Select
          label="Budget Range *"
          placeholder="Select range..."
          value={form.budget}
          onChange={(event) => updateField("budget", event.target.value)}
          options={budgets.map((budget) => ({ value: budget, label: budget }))}
          error={errors.budget}
        />
      </div>

      <Textarea
        label="Tell us about your project *"
        rows={5}
        placeholder="What are you building? What problem are you solving? What does success look like in 6 months?"
        value={form.message}
        onChange={(event) => updateField("message", event.target.value)}
        error={errors.message}
      />

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send project brief"
        )}
      </Button>

      <p className="text-center text-xs text-zinc-500">
        We respond within 24 hours. No spam, no sales pitches.
      </p>
    </form>
  );
}
