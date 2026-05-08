import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-36 pb-32 sm:pt-48 sm:pb-44">
      <div className="absolute inset-0 spotlight pointer-events-none" />
      <div className="absolute inset-0 bg-grid bg-grid-fade pointer-events-none" />

      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/50 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <span className="text-[12px] tracking-wide text-muted-foreground">
              AI legal triage — now in 10 languages
            </span>
          </motion.div>

          {/* Hero headline — cinematic scale */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl text-foreground"
          >
            Legal help,{" "}
            <br className="hidden sm:block" />
            <span className="text-accent-lavender">made calm.</span>
          </motion.h1>

          {/* Body — oversized, generous line-height */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mx-auto mt-9 max-w-[36rem] body-lg text-muted-foreground"
          >
            Describe your situation in any language. Our AI quietly classifies
            your case, explains your rights, and connects you to the right
            lawyer — or helps you resolve it yourself.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            <Link to="/legal-triage">
              <Button size="lg" className="group h-12 rounded-full px-7 text-[14px] font-medium glow-primary tracking-[-0.01em]">
                Start free AI triage
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link to="/lawyer-portal">
              <Button
                variant="ghost"
                size="lg"
                className="h-12 rounded-full px-6 text-[14px] font-normal text-muted-foreground hover:text-foreground hover:bg-accent tracking-[-0.01em]"
              >
                For lawyers
              </Button>
            </Link>
          </motion.div>

          {/* Trust note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.44 }}
            className="mt-7 text-[13px] text-muted-foreground/70 tracking-wide"
          >
            No sign-up required · Your data is never used to train AI
          </motion.p>
        </div>

        {/* Stats — editorial, hairline-framed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.52 }}
          className="mx-auto mt-28 max-w-3xl"
        >
          <div className="hairline mb-12" />
          <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-4">
            {[
              { value: "3", label: "Resolution paths" },
              { value: "10+", label: "Languages" },
              { value: "50", label: "US states" },
              { value: "0", label: "Data used to train" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1 }}
                >
                  {stat.value}
                </div>
                <div className="mt-3 eyebrow text-muted-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="hairline mt-12" />
        </motion.div>
      </div>
    </section>
  );
}
