import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Scale, ShieldCheck, Globe, ArrowLeft, ArrowRight, Sparkles,
  FileText, Users, Lock, Star, Clock, CheckCircle2, AlertCircle,
  Loader2, Shield, BookOpen, Briefcase, Eye, EyeOff,
  Phone, MessageCircle, ChevronDown, Download, ExternalLink, Zap,
} from "lucide-react";
import {
  US_STATES, CASE_TYPES, LANGUAGES, t, detectLanguage,
  CASE_ANALYSIS, TEMPLATES_BY_CASE, getLawyers,
  type MockLawyer, type LegalTemplate,
} from "@/lib/legalData";

// ─────────────────────────────────────────────────────────
// Step Progress Indicator
// ─────────────────────────────────────────────────────────
function StepBar({ step, lang }: { step: number; lang: string }) {
  const steps = [t(lang, "step1Title"), t(lang, "step2Title"), t(lang, "step3Title")];
  return (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((label, i) => {
        const num = i + 1;
        const active = num === step;
        const done = num < step;
        return (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div className="flex items-center gap-2 shrink-0">
              <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                done ? "bg-primary text-primary-foreground" :
                active ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2" :
                "bg-muted text-muted-foreground"
              }`}>
                {done ? <CheckCircle2 className="h-4 w-4" /> : num}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${active ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-px ${done ? "bg-primary" : "bg-border"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Privacy Banner
// ─────────────────────────────────────────────────────────
function PrivacyBanner({ lang }: { lang: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 mb-6">
      <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <Shield className="h-3.5 w-3.5" />
        {t(lang, "noTraining")}
      </div>
      <div className="h-3 w-px bg-emerald-300 hidden sm:block" />
      <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <Lock className="h-3.5 w-3.5" />
        {t(lang, "encryptedStorage")}
      </div>
      <div className="h-3 w-px bg-emerald-300 hidden sm:block" />
      <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <Eye className="h-3.5 w-3.5" />
        {t(lang, "evidenceProtection")}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Language Selector
// ─────────────────────────────────────────────────────────
function LanguageSelector({ lang, setLang }: { lang: string; setLang: (l: string) => void }) {
  const current = LANGUAGES.find(l => l.code === lang);
  return (
    <Select value={lang} onValueChange={setLang}>
      <SelectTrigger className="w-auto h-8 gap-1.5 text-xs border-border bg-background">
        <span>{current?.flag}</span>
        <span className="hidden sm:inline">{current?.label}</span>
      </SelectTrigger>
      <SelectContent>
        {LANGUAGES.map(l => (
          <SelectItem key={l.code} value={l.code}>
            <span className="flex items-center gap-2">
              <span>{l.flag}</span>
              <span>{l.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// ─────────────────────────────────────────────────────────
// AI Analysis Result
// ─────────────────────────────────────────────────────────
function AIAnalysisResult({ caseType, urgency, lang, onStartOver }: {
  caseType: string; urgency: string; lang: string; onStartOver: () => void;
}) {
  const analysis = CASE_ANALYSIS[caseType] || CASE_ANALYSIS.other;
  const riskColor = { low: "emerald", medium: "amber", high: "red" }[analysis.riskLevel];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-display text-xl font-bold text-foreground">{t(lang, "aiAnalysis")}</h2>
        <div className="flex gap-2">
          {urgency === "urgent" && (
            <Badge variant="destructive" className="text-xs">{t(lang, "urgencyBadge")}</Badge>
          )}
          <Badge variant="outline" className="text-xs border-primary/30 text-primary">
            <Sparkles className="h-3 w-3 mr-1" /> AI
          </Badge>
        </div>
      </div>

      {/* Classification */}
      <div className="rounded-xl bg-primary/5 border border-primary/10 p-4">
        <p className="text-xs font-medium text-primary mb-1">{t(lang, "caseClassification")}</p>
        <p className="text-sm font-semibold text-foreground">{analysis.classification}</p>
        <div className="flex gap-4 mt-3">
          <div>
            <p className="text-xs text-muted-foreground">{t(lang, "riskLevel")}</p>
            <p className={`text-xs font-semibold capitalize text-${riskColor}-600`}>{analysis.riskLevel}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{t(lang, "successLikelihood")}</p>
            <p className="text-xs font-semibold text-foreground">{analysis.successLikelihood}</p>
          </div>
        </div>
      </div>

      {/* Key Issues */}
      <div className="rounded-xl bg-card border border-border p-4">
        <p className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-amber-500" /> {t(lang, "keyIssues")}
        </p>
        <ul className="space-y-2">
          {analysis.keyIssues.map((issue, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="text-amber-500 mt-0.5 shrink-0">•</span> {issue}
            </li>
          ))}
        </ul>
      </div>

      {/* Your Rights */}
      <div className="rounded-xl bg-card border border-border p-4">
        <p className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
          <Scale className="h-3.5 w-3.5 text-primary" /> {t(lang, "yourRights")}
        </p>
        <ul className="space-y-2">
          {analysis.yourRights.map((right, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="h-3 w-3 text-primary mt-0.5 shrink-0" /> {right}
            </li>
          ))}
        </ul>
      </div>

      {/* Next Steps */}
      <div className="rounded-xl bg-card border border-border p-4">
        <p className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
          <ArrowRight className="h-3.5 w-3.5 text-primary" /> {t(lang, "nextSteps")}
        </p>
        <ol className="space-y-2">
          {analysis.nextSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="font-bold text-primary shrink-0">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
      </div>

      {/* Relevant Laws */}
      <div className="rounded-xl bg-muted/50 border border-border p-4">
        <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 text-muted-foreground" /> {t(lang, "relatedLaws")}
        </p>
        <div className="flex flex-wrap gap-2">
          {analysis.relevantLaws.map((law, i) => (
            <span key={i} className="text-xs bg-background border border-border rounded-md px-2 py-1 text-muted-foreground">{law}</span>
          ))}
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
        <p className="text-xs font-semibold text-blue-900 mb-1.5 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> {t(lang, "aiRecommends")}
        </p>
        <p className="text-xs text-blue-800">{analysis.recommendationReason}</p>
      </div>

      <Button variant="ghost" onClick={onStartOver} className="w-full text-muted-foreground text-xs">
        {t(lang, "startOver")}
      </Button>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// Templates Result
// ─────────────────────────────────────────────────────────
function TemplatesResult({ caseType, lang, onStartOver }: {
  caseType: string; lang: string; onStartOver: () => void;
}) {
  const rawTemplates = TEMPLATES_BY_CASE[caseType] || TEMPLATES_BY_CASE.other;
  const templates: LegalTemplate[] = rawTemplates;
  const typeIcon: Record<string, React.ReactNode> = {
    letter: <FileText className="h-4 w-4 text-blue-500" />,
    form: <Briefcase className="h-4 w-4 text-purple-500" />,
    guide: <BookOpen className="h-4 w-4 text-emerald-500" />,
    checklist: <CheckCircle2 className="h-4 w-4 text-amber-500" />,
  };
  const complexityColor: Record<string, string> = {
    simple: "emerald", moderate: "amber", complex: "red",
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">{t(lang, "serviceTemplate")}</h2>
        <p className="text-sm text-muted-foreground mt-1">Lawyer-drafted documents tailored to your case type.</p>
      </div>

      <div className="space-y-3">
        {templates.map((tmpl) => (
          <div key={tmpl.id} className="rounded-xl border border-border bg-card p-4 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5">{typeIcon[tmpl.type]}</div>
              <div>
                <p className="text-sm font-semibold text-foreground">{tmpl.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{tmpl.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className={`text-xs font-medium capitalize text-${complexityColor[tmpl.complexity]}-600`}>
                    {tmpl.complexity}
                  </span>
                  <span className="text-xs text-muted-foreground">{tmpl.pages} pages</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                <Download className="h-3 w-3" /> {t(lang, "downloadGuide")}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-800">
        <strong>Note:</strong> These templates are for informational purposes. For complex matters, consider consulting an attorney.
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onStartOver} className="flex-1 text-muted-foreground text-xs">
          {t(lang, "startOver")}
        </Button>
        <Button asChild className="flex-1 text-xs" variant="outline">
          <Link to="/lawyer-portal">{t(lang, "serviceLawyer")}</Link>
        </Button>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// Lawyer Match Result
// ─────────────────────────────────────────────────────────
function LawyerBadge({ badge, lang }: { badge: MockLawyer["badge"]; lang: string }) {
  const cfg = {
    topPick:      { label: t(lang, "topPick"),       color: "bg-blue-100 text-blue-700 border-blue-200" },
    goodMatch:    { label: t(lang, "goodMatch"),      color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    budgetFriendly:{ label: t(lang, "budgetFriendly"),color: "bg-amber-100 text-amber-700 border-amber-200" },
  }[badge];
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cfg.color}`}>{cfg.label}</span>;
}

function LawyerCard({ lawyer, rank, lang }: { lawyer: MockLawyer; rank: number; lang: string }) {
  const [expanded, setExpanded] = useState(rank === 0);
  const avatarColor = { blue: "bg-blue-100 text-blue-700", green: "bg-emerald-100 text-emerald-700", orange: "bg-amber-100 text-amber-700" }[lawyer.color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
      className={`rounded-xl border bg-card overflow-hidden ${rank === 0 ? "border-primary/30 shadow-md shadow-primary/5" : "border-border"}`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${avatarColor}`}>
              {lawyer.initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm text-foreground">{lawyer.name}</p>
                <LawyerBadge badge={lawyer.badge} lang={lang} />
              </div>
              <p className="text-xs text-muted-foreground">{lawyer.specialty}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-lg font-bold text-primary">{lawyer.matchScore}%</div>
            <div className="text-xs text-muted-foreground">{t(lang, "matchScore")}</div>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-4 mt-3">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
            <span className="font-medium text-foreground">{lawyer.rating}</span>
            <span>({lawyer.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Briefcase className="h-3 w-3" />
            {lawyer.yearsExp} {t(lang, "experience")}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {lawyer.responseTime}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Globe className="h-3 w-3" />
            {lawyer.languages.join(", ")}
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs font-medium bg-secondary rounded px-2 py-0.5">{lawyer.pricingModel}</span>
          <span className="text-xs text-muted-foreground">{lawyer.priceRange}</span>
        </div>

        {/* Why Recommended — expandable */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="mt-3 flex items-center gap-1 text-xs text-primary font-medium"
        >
          {t(lang, "whyRecommended")}
          <ChevronDown className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-2 space-y-1 overflow-hidden"
            >
              {lawyer.whyRecommended.map((w, i) => (
                <li key={i} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="h-3 w-3 text-primary mt-0.5 shrink-0" /> {w}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* CTA buttons */}
      <div className="border-t border-border px-4 py-3 flex gap-2">
        <Button size="sm" className="flex-1 text-xs h-8 gap-1">
          <Phone className="h-3 w-3" /> {t(lang, "bookConsult")}
        </Button>
        <Button size="sm" variant="outline" className="flex-1 text-xs h-8 gap-1">
          <MessageCircle className="h-3 w-3" /> {t(lang, "chatFirst")}
        </Button>
      </div>
    </motion.div>
  );
}

function LawyerResult({ caseType, lang, onStartOver }: {
  caseType: string; lang: string; onStartOver: () => void;
}) {
  const lawyers = getLawyers(caseType);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">{t(lang, "serviceLawyer")}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Based on your case type, state, and budget, we found {lawyers.length} lawyers best suited for you.
        </p>
      </div>
      <div className="space-y-4">
        {lawyers.map((lawyer, i) => (
          <LawyerCard key={lawyer.id} lawyer={lawyer} rank={i} lang={lang} />
        ))}
      </div>
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-start gap-2">
        <Shield className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>Lawyers only see an anonymous case summary — no personal info shared until YOU choose to connect.</span>
      </div>
      <Button variant="ghost" onClick={onStartOver} className="w-full text-muted-foreground text-xs">
        {t(lang, "startOver")}
      </Button>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// Service Selection Step
// ─────────────────────────────────────────────────────────
function ServiceCard({
  icon, title, desc, badge, selected, onClick, accentColor,
}: {
  icon: React.ReactNode; title: string; desc: string;
  badge?: string; selected: boolean; onClick: () => void; accentColor: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full text-left rounded-xl border p-4 transition-all ${
        selected
          ? `border-${accentColor}-400 bg-${accentColor}-50 shadow-sm`
          : "border-border bg-card hover:border-muted-foreground/30"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
          selected ? `bg-${accentColor}-100` : "bg-muted"
        }`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm text-foreground">{title}</p>
            {badge && (
              <span className="text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded font-medium">{badge}</span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
        </div>
        {selected && <CheckCircle2 className={`h-5 w-5 text-${accentColor}-500 shrink-0`} />}
      </div>
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────
export default function LegalTriagePage() {
  const [lang, setLang] = useState("en");
  const [step, setStep] = useState(1);
  const [situation, setSituation] = useState("");
  const [detectedLang, setDetectedLang] = useState<string | null>(null);
  const [caseType, setCaseType] = useState("");
  const [state, setState] = useState("");
  const [urgency, setUrgency] = useState("normal");
  const [budget, setBudget] = useState("flexible");
  const [service, setService] = useState<"ai" | "template" | "lawyer" | "">("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<"ai" | "template" | "lawyer" | null>(null);
  const detectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-detect language as user types
  useEffect(() => {
    if (detectTimeout.current) clearTimeout(detectTimeout.current);
    detectTimeout.current = setTimeout(() => {
      if (situation.length > 15) {
        const detected = detectLanguage(situation);
        setDetectedLang(detected);
        if (detected !== "en") setLang(detected);
      }
    }, 800);
    return () => { if (detectTimeout.current) clearTimeout(detectTimeout.current); };
  }, [situation]);

  const canGoStep2 = situation.trim().length >= 20;
  const canGoStep3 = caseType && state;
  const canAnalyze = service !== "";

  function handleAnalyze() {
    if (!service) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setResult(service as "ai" | "template" | "lawyer");
    }, 1800);
  }

  function handleStartOver() {
    setSituation("");
    setCaseType("");
    setState("");
    setUrgency("normal");
    setBudget("flexible");
    setService("");
    setResult(null);
    setDetectedLang(null);
    setStep(1);
  }

  const detectedLangLabel = LANGUAGES.find(l => l.code === detectedLang)?.label;

  return (
    <div className="min-h-screen bg-[#f6f7f9]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-white/90 backdrop-blur-md">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15">
              <Scale className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="font-display text-base font-bold text-foreground">LegalAI</span>
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSelector lang={lang} setLang={setLang} />
            <Link to="/lawyer-portal">
              <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5">
                <Briefcase className="h-3.5 w-3.5" /> Lawyer Portal
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-10">
        {/* Title */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold text-[#0f172a] tracking-tight mb-2"
          >
            {t(lang, "title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base text-muted-foreground"
          >
            {t(lang, "subtitle")}
          </motion.p>
        </div>

        {/* Results view */}
        {result ? (
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <PrivacyBanner lang={lang} />
            {result === "ai" && (
              <AIAnalysisResult caseType={caseType} urgency={urgency} lang={lang} onStartOver={handleStartOver} />
            )}
            {result === "template" && (
              <TemplatesResult caseType={caseType} lang={lang} onStartOver={handleStartOver} />
            )}
            {result === "lawyer" && (
              <LawyerResult caseType={caseType} lang={lang} onStartOver={handleStartOver} />
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <PrivacyBanner lang={lang} />

            {/* Analyzing overlay */}
            <AnimatePresence>
              {analyzing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-2xl"
                >
                  <Loader2 className="h-8 w-8 text-primary animate-spin mb-4" />
                  <p className="font-medium text-foreground">{t(lang, "analyzing")}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              {!result && <StepBar step={step} lang={lang} />}

              <AnimatePresence mode="wait">
                {/* ── STEP 1: Describe Situation ── */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        {t(lang, "step1Title")}
                      </label>
                      <Textarea
                        value={situation}
                        onChange={e => setSituation(e.target.value)}
                        placeholder={t(lang, "placeholder")}
                        rows={6}
                        className="resize-none text-sm bg-[#f8f9fb] border-border/60 focus:border-primary/40"
                      />
                      {detectedLang && detectedLang !== "en" && detectedLangLabel && (
                        <motion.p
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1"
                        >
                          <Globe className="h-3 w-3" />
                          {t(lang, "detectedLang")} {LANGUAGES.find(l => l.code === detectedLang)?.flag} {detectedLangLabel}
                          {" — "}
                          <button onClick={() => setLang(detectedLang!)} className="text-primary font-medium underline-offset-2 hover:underline">
                            Switch UI to {detectedLangLabel}
                          </button>
                        </motion.p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {situation.trim().length}/20 minimum characters
                        {!canGoStep2 && situation.length > 0 && " — please add more detail"}
                      </p>
                    </div>

                    {/* Evidence upload notice */}
                    <div className="rounded-lg border border-dashed border-border bg-[#f8f9fb] p-4">
                      <div className="flex items-start gap-3">
                        <EyeOff className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-foreground">{t(lang, "evidenceProtection")}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{t(lang, "evidenceProtectionDesc")}</p>
                          <Button size="sm" variant="outline" className="mt-2 h-7 text-xs gap-1.5" disabled>
                            <FileText className="h-3 w-3" /> Upload Evidence (coming soon)
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => setStep(2)}
                      disabled={!canGoStep2}
                      className="w-full gap-2"
                    >
                      {t(lang, "next")} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}

                {/* ── STEP 2: Case Details ── */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    {/* Case Type */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        {t(lang, "caseTypeLabel")}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {CASE_TYPES.map(ct => (
                          <button
                            key={ct.id}
                            onClick={() => setCaseType(ct.id)}
                            className={`text-left rounded-lg border p-3 transition-all text-sm ${
                              caseType === ct.id
                                ? "border-primary bg-primary/5"
                                : "border-border bg-[#f8f9fb] hover:border-muted-foreground/40"
                            }`}
                          >
                            <span className="block text-base mb-1">{ct.icon}</span>
                            <span className="font-medium text-xs text-foreground block">{ct.label}</span>
                            <span className="text-xs text-muted-foreground">{ct.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* US State */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        {t(lang, "stateLabel")}
                      </label>
                      <Select value={state} onValueChange={setState}>
                        <SelectTrigger className="bg-[#f8f9fb] border-border/60">
                          <SelectValue placeholder="Select your state" />
                        </SelectTrigger>
                        <SelectContent className="max-h-64">
                          {US_STATES.map(s => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Urgency */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        {t(lang, "urgencyLabel")}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "urgent", label: t(lang, "urgent"), icon: <AlertCircle className="h-3.5 w-3.5 text-red-500" /> },
                          { id: "normal", label: t(lang, "normal"), icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> },
                        ].map(u => (
                          <button
                            key={u.id}
                            onClick={() => setUrgency(u.id)}
                            className={`flex items-start gap-2 rounded-lg border p-3 text-left transition-all ${
                              urgency === u.id ? "border-primary bg-primary/5" : "border-border bg-[#f8f9fb]"
                            }`}
                          >
                            {u.icon}
                            <span className="text-xs text-foreground">{u.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        {t(lang, "budgetLabel")}
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "cost-sensitive", label: t(lang, "costSensitive") },
                          { id: "flexible", label: t(lang, "flexible") },
                          { id: "premium", label: t(lang, "premium") },
                        ].map(b => (
                          <button
                            key={b.id}
                            onClick={() => setBudget(b.id)}
                            className={`rounded-lg border p-2.5 text-center text-xs font-medium transition-all ${
                              budget === b.id ? "border-primary bg-primary/5 text-primary" : "border-border bg-[#f8f9fb] text-foreground"
                            }`}
                          >
                            {b.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setStep(1)} className="gap-1.5">
                        <ArrowLeft className="h-4 w-4" /> {t(lang, "back")}
                      </Button>
                      <Button onClick={() => setStep(3)} disabled={!canGoStep3} className="flex-1 gap-2">
                        {t(lang, "next")} <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 3: Service Selection ── */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">{t(lang, "step3Title")}</p>
                      <p className="text-xs text-muted-foreground">
                        Based on your {CASE_TYPES.find(c => c.id === caseType)?.label} case in {state}.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <ServiceCard
                        icon={<Sparkles className="h-5 w-5 text-blue-600" />}
                        title={t(lang, "serviceAI")}
                        desc={t(lang, "serviceAIDesc")}
                        badge="Free"
                        accentColor="blue"
                        selected={service === "ai"}
                        onClick={() => setService("ai")}
                      />
                      <ServiceCard
                        icon={<FileText className="h-5 w-5 text-purple-600" />}
                        title={t(lang, "serviceTemplate")}
                        desc={t(lang, "serviceTemplateDesc")}
                        accentColor="purple"
                        selected={service === "template"}
                        onClick={() => setService("template")}
                      />
                      <ServiceCard
                        icon={<Users className="h-5 w-5 text-emerald-600" />}
                        title={t(lang, "serviceLawyer")}
                        desc={t(lang, "serviceLawyerDesc")}
                        badge="Recommended"
                        accentColor="emerald"
                        selected={service === "lawyer"}
                        onClick={() => setService("lawyer")}
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" onClick={() => setStep(2)} className="gap-1.5">
                        <ArrowLeft className="h-4 w-4" /> {t(lang, "back")}
                      </Button>
                      <Button
                        onClick={handleAnalyze}
                        disabled={!canAnalyze}
                        className="flex-1 gap-2"
                      >
                        <Zap className="h-4 w-4" /> {t(lang, "analyze")}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
