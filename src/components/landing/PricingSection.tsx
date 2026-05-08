import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "AI triage",
    price: "Free",
    period: "",
    description: "Instant analysis of your legal situation",
    features: [
      "AI case classification & urgency",
      "Plain-language rights",
      "Recommended next steps",
      "Relevant laws & statutes",
      "10+ language support",
      "Evidence protection",
      "No sign-up",
    ],
    cta: "Start free triage",
    ctaLink: "/legal-triage",
    popular: false,
  },
  {
    name: "DIY templates",
    price: "$29",
    period: "one-time",
    description: "Lawyer-drafted documents for your case",
    features: [
      "All AI triage features",
      "Unlimited template downloads",
      "State-specific documents",
      "Demand letters & filings",
      "Step-by-step filing guides",
      "Evidence collection templates",
      "Lifetime access",
    ],
    cta: "Get templates",
    ctaLink: "/legal-triage",
    popular: true,
  },
  {
    name: "Lawyer match",
    price: "Free",
    period: "to match",
    description: "Lawyers pay to be in our network — not you",
    features: [
      "All AI triage features",
      "AI-scored top 3 matches",
      "Why-recommended rationale",
      "Anonymous case submission",
      "Double-consent privacy",
      "Redacted evidence sharing",
      "Lawyers compete for your case",
    ],
    cta: "Find my lawyer",
    ctaLink: "/legal-triage",
    popular: false,
  },
];

const lawyerFeatures = [
  "Anonymized case feed in your practice areas",
  "AI-generated case summaries (no raw data)",
  "Match score with 7-factor breakdown",
  "Express interest, pass, or request info",
  "Double-consent privacy",
  "Case value & complexity estimates",
  "Pay per connection or monthly",
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-32 sm:py-40 bg-secondary/40 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center mb-24">
          <p className="eyebrow mb-5">Pricing</p>
          <h2 className="display-lg text-foreground">Honest, transparent.</h2>
          <p className="mt-6 body-md text-muted-foreground max-w-md mx-auto">
            Triage is always free. Pay only if you want templates or lawyer matching.
          </p>
        </div>

        {/* Client plans */}
        <div className="grid gap-6 lg:grid-cols-3 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-2xl bg-card p-9 ${
                plan.popular ? "shadow-elevated ring-1 ring-primary/25" : "shadow-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-3.5 py-0.5 text-[10px] uppercase tracking-[0.12em] font-medium text-background whitespace-nowrap">
                  Most popular
                </div>
              )}

              <h3 className="text-[13px] font-medium text-muted-foreground tracking-wide uppercase">
                {plan.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-2">
                <span
                  className="text-foreground font-display"
                  style={{ fontSize: "clamp(2.5rem, 4vw, 3.25rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-[13px] text-muted-foreground">/ {plan.period}</span>
                )}
              </div>
              <p className="mt-3 text-[14px] text-muted-foreground leading-relaxed">
                {plan.description}
              </p>

              <Link to={plan.ctaLink} className="mt-8">
                <Button
                  className={`w-full rounded-full h-11 text-[13.5px] font-medium tracking-[-0.01em] ${plan.popular ? "glow-primary" : ""}`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Link>

              <ul className="mt-8 space-y-3.5 border-t border-border pt-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[14px] text-foreground/75 leading-snug">
                    <Check className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" strokeWidth={2.2} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Lawyer plan */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-card p-9 sm:p-12 shadow-card"
        >
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md">
              <p className="eyebrow mb-4">For lawyers & firms</p>
              <h3 className="display-md text-foreground">
                Lawyer network access
              </h3>
              <p className="mt-4 body-sm text-muted-foreground">
                Receive AI-matched cases in your practice area, with anonymized
                summaries that let you evaluate fit before committing.
              </p>
            </div>
            <div className="shrink-0 sm:text-right">
              <div className="flex items-baseline gap-2 sm:justify-end">
                <span
                  className="text-foreground font-display"
                  style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}
                >
                  $149
                </span>
                <span className="text-[13px] text-muted-foreground">/ month per attorney</span>
              </div>
              <Link to="/lawyer-portal">
                <Button variant="outline" className="mt-5 rounded-full h-10 px-6 text-[13px] font-medium tracking-[-0.01em]">
                  View lawyer portal
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 border-t border-border pt-7">
            {lawyerFeatures.map((f) => (
              <div key={f} className="flex items-start gap-3 text-[14px] text-foreground/70 leading-snug">
                <Check className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" strokeWidth={2.2} />
                {f}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
