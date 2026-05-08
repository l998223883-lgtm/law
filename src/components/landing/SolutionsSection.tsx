import { motion } from "framer-motion";

const caseTypes = [
  { title: "Employment disputes", stat: "Most common", desc: "Wrongful termination, discrimination, wage theft, retaliation" },
  { title: "Immigration", stat: "Time-sensitive", desc: "Visas, green cards, deportation defense, asylum claims" },
  { title: "Housing & tenant", stat: "Respond within days", desc: "Eviction defense, habitability, landlord disputes" },
  { title: "Family law", stat: "High emotional stakes", desc: "Divorce, custody, child support, domestic violence" },
  { title: "Criminal defense", stat: "Act immediately", desc: "DUI, assault, drug charges, fraud, expungements" },
  { title: "Personal injury", stat: "No win, no fee", desc: "Car accidents, medical malpractice, slip & fall" },
  { title: "Contract disputes", stat: "Often self-resolvable", desc: "Breach of contract, business agreements, freelance" },
  { title: "Consumer protection", stat: "Strong federal laws", desc: "Fraud, scams, defective products, credit disputes" },
];

const languages = ["English", "Español", "中文", "Français", "Português", "العربية", "हिन्दी", "한국어", "Tiếng Việt", "Русский"];

export function SolutionsSection() {
  return (
    <section className="relative py-32 sm:py-40">
      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center mb-24">
          <p className="eyebrow mb-5">Coverage</p>
          <h2 className="display-lg text-foreground">Every major legal area.</h2>
          <p className="mt-6 body-md text-muted-foreground max-w-lg mx-auto">
            Trained on US law across all 50 states. Whatever you're facing, we route you to the right help.
          </p>
        </div>

        <div className="grid gap-px rounded-2xl border border-border bg-border overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {caseTypes.map((ct, i) => (
            <motion.div
              key={ct.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="bg-card px-7 py-7 transition-colors hover:bg-accent/40"
            >
              <p className="eyebrow text-primary/70 mb-4">{ct.stat}</p>
              <h3 className="text-[15px] font-medium text-foreground tracking-[-0.018em] leading-snug mb-2.5">
                {ct.title}
              </h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{ct.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Language strip */}
        <div className="mt-24 text-center">
          <p className="eyebrow mb-8">Speak your language</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {languages.map((l) => (
              <span key={l} className="text-[15px] text-muted-foreground hover:text-foreground transition-colors tracking-[-0.01em]">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
