import { Sparkles, FileText, Users, Shield, Globe, Scale, Zap, Lock, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const paths = [
  {
    icon: Sparkles,
    badge: "Free · Instant",
    title: "AI legal analysis",
    description:
      "Describe your situation in any language. The model classifies your case, explains your rights, and recommends next steps — privately.",
    bullets: ["Understands 10+ languages", "Plain-language rights", "No data used for training"],
  },
  {
    icon: FileText,
    badge: "Self-service",
    title: "DIY legal templates",
    description:
      "Lawyer-drafted demand letters, complaint filings, and step-by-step guides — tailored to your case type and state.",
    bullets: ["Lawyer-drafted documents", "State-specific", "Employment, housing, consumer & more"],
  },
  {
    icon: Users,
    badge: "Recommended",
    title: "Find a matched lawyer",
    description:
      "When your case is too complex, we match you with vetted lawyers in your case type, state, and budget — and explain why.",
    bullets: ["AI-scored match (0–100%)", "Why-recommended for each", "Double-consent privacy"],
  },
];

const trustFeatures = [
  { icon: Shield, title: "Zero AI training on your data", description: "Your case details, evidence, and personal information are never used to train any AI model." },
  { icon: Lock, title: "Evidence redaction", description: "Names, dates, and identifying details are automatically removed before any lawyer sees your evidence." },
  { icon: Globe, title: "10+ languages", description: "Spanish, Chinese, French, Portuguese, Arabic, Hindi, Korean, Vietnamese, Russian, English." },
  { icon: Scale, title: "Double-consent matching", description: "Lawyers see anonymized summaries. Contact info is shared only when both sides agree." },
  { icon: Star, title: "Vetted lawyers only", description: "Every attorney is licensed, verified, and reviewed. You see scores, pricing, and rationale." },
  { icon: Zap, title: "State-specific guidance", description: "Our triage applies the right state statutes, deadlines, and local rules to your situation." },
];

export function FeaturesSection() {
  return (
    <>
      {/* ── 3 Paths ── */}
      <section id="solutions" className="relative py-32 sm:py-40">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center mb-24">
            <p className="eyebrow mb-5">Three paths</p>
            <h2 className="display-lg text-foreground">
              Resolve it your way.
            </h2>
            <p className="mt-6 body-md text-muted-foreground max-w-lg mx-auto">
              After triage, you choose the path that fits your situation and budget. No upsell, no pressure.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3">
            {paths.map((path, i) => (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col bg-card p-9 transition-colors hover:bg-accent/40"
              >
                <div className="mb-9 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <path.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </div>
                  <span className="eyebrow text-muted-foreground/80">
                    {path.badge}
                  </span>
                </div>

                <h3 className="display-md text-foreground">
                  {path.title}
                </h3>
                <p className="mt-4 body-sm text-muted-foreground leading-relaxed">
                  {path.description}
                </p>

                <ul className="mt-9 space-y-3 border-t border-border pt-7">
                  {path.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[14px] text-foreground/70 leading-snug">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/legal-triage">
              <Button size="lg" className="group h-12 rounded-full px-7 text-[14px] font-medium glow-primary tracking-[-0.01em]">
                Start AI triage — it's free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Lawyer matching flow ── */}
      <section id="features" className="relative py-32 sm:py-40 bg-secondary/40 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center mb-24">
            <p className="eyebrow mb-5">Lawyer matching</p>
            <h2 className="display-lg text-foreground">A scored, anonymous match.</h2>
            <p className="mt-6 body-md text-muted-foreground max-w-lg mx-auto">
              Seven factors, one match score. So you see the right fit — not a random list.
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            {[
              { step: "01", title: "AI case classification", desc: "We extract case type, urgency, complexity, budget sensitivity, state, and contact preference." },
              { step: "02", title: "7-factor matching score", desc: "Practice area (30%), state license (20%), budget fit (15%), response speed (10%), complexity (10%), client rating (10%), availability (5%)." },
              { step: "03", title: "Top 3 matches shown", desc: "Top Pick, Good Match, Budget Option — each with score, pricing model, languages, and why-recommended rationale." },
              { step: "04", title: "Double-consent connection", desc: "Lawyers express interest anonymously. You approve before any contact info is shared." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="grid grid-cols-[3rem_1fr] gap-8 py-8 border-b border-border last:border-b-0"
              >
                <div className="font-mono text-[11px] text-muted-foreground/50 tracking-widest pt-1.5">
                  {item.step}
                </div>
                <div>
                  <h4 className="text-[17px] font-medium text-foreground tracking-[-0.02em] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 body-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust & security ── */}
      <section className="relative py-32 sm:py-40">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center mb-24">
            <p className="eyebrow mb-5">Privacy by design</p>
            <h2 className="display-lg text-foreground">Built quietly. Built for trust.</h2>
            <p className="mt-6 body-md text-muted-foreground max-w-lg mx-auto">
              Legal matters are sensitive. Every detail is engineered for restraint and discretion.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {trustFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary mb-6">
                  <feature.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </div>
                <h3 className="text-[16px] font-medium text-foreground tracking-[-0.018em] leading-snug mb-3">
                  {feature.title}
                </h3>
                <p className="body-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
