import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Scale, ShieldCheck, Star, Clock, Briefcase, Filter, Bell,
  CheckCircle2, XCircle, MessageCircle, Eye, EyeOff, Lock,
  TrendingUp, AlertCircle, ChevronDown, ChevronRight, Users,
  BarChart3, ArrowRight, Sparkles, Shield,
} from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

// ─────────────────────────────────────────────────────────
// Mock Data
// ─────────────────────────────────────────────────────────

interface EvidenceItem {
  type: string;
  label: string;
}

interface PortalCase {
  id: string;
  caseType: string;
  caseTypeLabel: string;
  caseTypeIcon: string;
  state: string;
  urgency: "urgent" | "normal";
  complexity: "simple" | "moderate" | "complex";
  budget: "cost-sensitive" | "flexible" | "premium";
  matchScore: number;
  aiSummary: string;
  evidencePreview: EvidenceItem[];
  estimatedValue: string;
  litigationLikelihood: string;
  clientExpectation: string;
  aiConfidence: number;
  postedTime: string;
  status: "new" | "interested" | "passed";
}

const MOCK_CASES: PortalCase[] = [
  {
    id: "c1",
    caseType: "employment",
    caseTypeLabel: "Employment Dispute",
    caseTypeIcon: "💼",
    state: "California",
    urgency: "urgent",
    complexity: "moderate",
    budget: "flexible",
    matchScore: 94,
    aiSummary: "Client alleges wrongful termination following internal HR complaint regarding workplace harassment. Employer cited performance deficiencies. Client possesses documented email communications and performance reviews contradicting the stated cause. Client is seeking advice on wrongful termination and potential retaliation claim.",
    evidencePreview: [
      { type: "email", label: "Email correspondence (3 documents)" },
      { type: "doc", label: "Performance reviews (2 documents)" },
      { type: "doc", label: "HR complaint filing" },
    ],
    estimatedValue: "Medium ($20k – $80k)",
    litigationLikelihood: "Moderate",
    clientExpectation: "Settlement preferred",
    aiConfidence: 82,
    postedTime: "2 hours ago",
    status: "new",
  },
  {
    id: "c2",
    caseType: "immigration",
    caseTypeLabel: "Immigration",
    caseTypeIcon: "🌍",
    state: "New York",
    urgency: "urgent",
    complexity: "complex",
    budget: "premium",
    matchScore: 89,
    aiSummary: "Client holds an H-1B visa with employer sponsorship that is being terminated. Client faces potential status violation within 60 days. Has a pending I-485 adjustment of status application. Seeking urgent advice on maintaining lawful status, alternative visa pathways, and preservation of green card process.",
    evidencePreview: [
      { type: "doc", label: "Employment termination notice" },
      { type: "doc", label: "I-485 filing receipt" },
      { type: "doc", label: "H-1B approval notice" },
    ],
    estimatedValue: "High (status preservation)",
    litigationLikelihood: "Low (administrative)",
    clientExpectation: "Status preservation, alternative path",
    aiConfidence: 91,
    postedTime: "5 hours ago",
    status: "new",
  },
  {
    id: "c3",
    caseType: "personal_injury",
    caseTypeLabel: "Personal Injury",
    caseTypeIcon: "🏥",
    state: "Texas",
    urgency: "normal",
    complexity: "moderate",
    budget: "cost-sensitive",
    matchScore: 76,
    aiSummary: "Client sustained injuries in a rear-end collision approximately 6 weeks ago. Other driver was cited for running a red light. Client has medical documentation of soft tissue injuries and ongoing physical therapy. Insurance company has made an initial offer that client believes is insufficient.",
    evidencePreview: [
      { type: "doc", label: "Police report" },
      { type: "doc", label: "Medical records & bills" },
      { type: "photo", label: "Vehicle damage photos (12)" },
    ],
    estimatedValue: "Medium ($15k – $50k)",
    litigationLikelihood: "Low (likely settlement)",
    clientExpectation: "Fair settlement offer",
    aiConfidence: 75,
    postedTime: "1 day ago",
    status: "new",
  },
  {
    id: "c4",
    caseType: "family",
    caseTypeLabel: "Family Law",
    caseTypeIcon: "🏡",
    state: "Florida",
    urgency: "normal",
    complexity: "complex",
    budget: "flexible",
    matchScore: 71,
    aiSummary: "Client is seeking divorce after an 11-year marriage with two minor children (ages 8 and 5). Both parties have been employed. Shared marital home with mortgage. Dispute over primary custody and time-sharing schedule. No allegations of domestic violence. Client prefers collaborative approach.",
    evidencePreview: [
      { type: "doc", label: "Financial disclosure documents" },
      { type: "doc", label: "Property records" },
    ],
    estimatedValue: "Complex (assets + custody)",
    litigationLikelihood: "Low (collaborative preferred)",
    clientExpectation: "Fair custody & asset division",
    aiConfidence: 79,
    postedTime: "2 days ago",
    status: "new",
  },
];

// ─────────────────────────────────────────────────────────
// Redacted Text Component
// ─────────────────────────────────────────────────────────
function RedactedText({ children }: { children: string }) {
  return (
    <span className="relative inline">
      <span className="text-transparent bg-foreground/90 rounded-sm select-none px-0.5">{children}</span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────
// Evidence Preview Row
// ─────────────────────────────────────────────────────────
function EvidenceRow({ item }: { item: EvidenceItem }) {
  const icon: Record<string, string> = { email: "✉️", doc: "📄", photo: "📷" };
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{icon[item.type] || "📋"}</span>
        <span className="blur-[3px] select-none">{item.label}</span>
      </div>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <EyeOff className="h-3 w-3" />
        <span>Redacted</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Complexity & Urgency Badges
// ─────────────────────────────────────────────────────────
function UrgencyBadge({ urgency }: { urgency: "urgent" | "normal" }) {
  return urgency === "urgent" ? (
    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200">
      <AlertCircle className="h-2.5 w-2.5" /> Urgent
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
      Standard
    </span>
  );
}

function ComplexityBadge({ complexity }: { complexity: "simple" | "moderate" | "complex" }) {
  const cfg = {
    simple:   "bg-emerald-100 text-emerald-700",
    moderate: "bg-amber-100 text-amber-700",
    complex:  "bg-orange-100 text-orange-700",
  }[complexity];
  return (
    <span className={`text-xs capitalize px-2 py-0.5 rounded-full font-medium ${cfg}`}>{complexity}</span>
  );
}

function BudgetBadge({ budget }: { budget: string }) {
  const cfg: Record<string, string> = {
    "cost-sensitive": "bg-blue-100 text-blue-700",
    flexible:         "bg-purple-100 text-purple-700",
    premium:          "bg-amber-100 text-amber-700",
  };
  const label: Record<string, string> = {
    "cost-sensitive": "Cost-Sensitive",
    flexible:         "Flexible Budget",
    premium:          "Premium",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg[budget]}`}>{label[budget]}</span>
  );
}

// ─────────────────────────────────────────────────────────
// Case Card
// ─────────────────────────────────────────────────────────
function CaseCard({
  case_: c,
  onInterested,
  onPass,
  onMoreInfo,
}: {
  case_: PortalCase;
  onInterested: (id: string) => void;
  onPass: (id: string) => void;
  onMoreInfo: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  const scoreColor =
    c.matchScore >= 90 ? "text-emerald-600" :
    c.matchScore >= 75 ? "text-blue-600" :
    "text-amber-600";

  const scoreBg =
    c.matchScore >= 90 ? "bg-emerald-50 border-emerald-200" :
    c.matchScore >= 75 ? "bg-blue-50 border-blue-200" :
    "bg-amber-50 border-amber-200";

  if (c.status === "passed") {
    return (
      <div className="rounded-xl border border-border bg-muted/30 p-4 opacity-60">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <XCircle className="h-4 w-4" />
          <span>{c.caseTypeIcon} {c.caseTypeLabel} — {c.state}</span>
          <span className="ml-auto text-xs">Passed</span>
        </div>
      </div>
    );
  }

  if (c.status === "interested") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <div className="flex items-center gap-2 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          <span>{c.caseTypeIcon} {c.caseTypeLabel} — {c.state}</span>
          <span className="ml-auto text-xs font-medium">Interest sent — awaiting client approval</span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="rounded-xl border border-border bg-card shadow-sm overflow-hidden"
    >
      {/* Card Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{c.caseTypeIcon}</span>
              <span className="font-semibold text-sm text-foreground">{c.caseTypeLabel}</span>
              <UrgencyBadge urgency={c.urgency} />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">{c.state}</span>
              <ComplexityBadge complexity={c.complexity} />
              <BudgetBadge budget={c.budget} />
            </div>
          </div>
          <div className={`text-center rounded-xl border px-3 py-2 shrink-0 ${scoreBg}`}>
            <div className={`text-2xl font-bold ${scoreColor}`}>{c.matchScore}%</div>
            <div className="text-xs text-muted-foreground">match</div>
          </div>
        </div>

        {/* AI Summary — anonymized */}
        <div className="mt-3">
          <p className="text-xs font-semibold text-foreground mb-1.5 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" /> Anonymous AI Summary
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">{c.aiSummary}</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-border/50">
          <div>
            <p className="text-xs text-muted-foreground">Est. Value</p>
            <p className="text-xs font-semibold text-foreground">{c.estimatedValue}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Litigation</p>
            <p className="text-xs font-semibold text-foreground">{c.litigationLikelihood}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">AI Confidence</p>
            <p className="text-xs font-semibold text-foreground">{c.aiConfidence}%</p>
          </div>
        </div>
      </div>

      {/* Expandable Section */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-2 border-t border-border/50 bg-muted/30 text-xs text-muted-foreground hover:bg-muted/50 transition-colors"
      >
        <span className="flex items-center gap-1.5">
          <Eye className="h-3 w-3" /> Evidence preview (redacted)
        </span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 bg-muted/20">
              <div className="rounded-lg border border-border bg-background p-3 mb-3">
                <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Lock className="h-3 w-3" /> Evidence Files (names/dates hidden)
                </p>
                {c.evidencePreview.map((item, i) => (
                  <EvidenceRow key={i} item={item} />
                ))}
              </div>

              {/* AI Risk Panel */}
              <div className="rounded-lg border border-border bg-background p-3">
                <p className="text-xs font-medium text-foreground mb-2 flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-primary" /> AI Risk & Opportunity
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Client Expectation</p>
                    <p className="text-xs font-medium text-foreground">{c.clientExpectation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Complexity</p>
                    <p className="text-xs font-medium capitalize text-foreground">{c.complexity}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Posted time */}
      <div className="px-4 py-1.5 border-t border-border/30">
        <p className="text-xs text-muted-foreground">Posted {c.postedTime}</p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-2 p-3 border-t border-border bg-muted/20">
        <Button
          size="sm"
          className="h-8 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700"
          onClick={() => onInterested(c.id)}
        >
          <CheckCircle2 className="h-3.5 w-3.5" /> Interested
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-8 text-xs gap-1"
          onClick={() => onMoreInfo(c.id)}
        >
          <MessageCircle className="h-3.5 w-3.5" /> More Info
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 text-xs gap-1 text-muted-foreground hover:text-red-600"
          onClick={() => onPass(c.id)}
        >
          <XCircle className="h-3.5 w-3.5" /> Pass
        </Button>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// Double-Consent Modal
// ─────────────────────────────────────────────────────────
function ConsentModal({ onConfirm, onClose }: { onConfirm: () => void; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl border border-border shadow-2xl max-w-sm w-full p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">Double-Consent Required</p>
            <p className="text-xs text-muted-foreground">Privacy-first matching protocol</p>
          </div>
        </div>

        <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 mb-4">
          <p className="text-xs text-blue-800 leading-relaxed">
            Your interest will be sent to the client <strong>anonymously</strong>. The client must approve before any contact information is shared on either side.
          </p>
        </div>

        <div className="space-y-2 mb-5">
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
            Client sees: Your specialty, experience, and match score only
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
            Your identity is hidden until the client chooses to connect
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
            You receive client contact info only after mutual consent
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1 text-sm">Cancel</Button>
          <Button onClick={onConfirm} className="flex-1 text-sm bg-emerald-600 hover:bg-emerald-700">
            Send Interest
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// Main Lawyer Portal Page
// ─────────────────────────────────────────────────────────
export default function LawyerPortalPage() {
  const [cases, setCases] = useState<PortalCase[]>(MOCK_CASES);
  const [filter, setFilter] = useState("all");
  const [consentCase, setConsentCase] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"cases" | "stats">("cases");

  const newCount = cases.filter(c => c.status === "new").length;
  const interestedCount = cases.filter(c => c.status === "interested").length;

  function handleInterested(id: string) {
    setConsentCase(id);
  }

  function handleConsentConfirm() {
    if (consentCase) {
      setCases(prev => prev.map(c => c.id === consentCase ? { ...c, status: "interested" } : c));
    }
    setConsentCase(null);
  }

  function handlePass(id: string) {
    setCases(prev => prev.map(c => c.id === id ? { ...c, status: "passed" } : c));
  }

  function handleMoreInfo(id: string) {
    // In a real app: open a chat or request more details
    alert("In a live system, this sends an anonymous question to the client via our secure messaging system.");
  }

  const filtered = cases.filter(c => {
    if (filter === "all") return true;
    if (filter === "urgent") return c.urgency === "urgent";
    if (filter === "high-value") return c.matchScore >= 85;
    if (filter === "interested") return c.status === "interested";
    return true;
  });

  return (
    <div className="min-h-screen bg-[#f6f7f9]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-white/90 backdrop-blur-md">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15">
                <Scale className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-display text-base font-bold text-foreground">LegalAI</span>
            </Link>
            <span className="text-muted-foreground/40">|</span>
            <span className="text-sm font-semibold text-foreground">Lawyer Portal</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </div>
            <div className="relative">
              <Bell className="h-4 w-4 text-muted-foreground" />
              {newCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-xs text-white flex items-center justify-center font-bold">{newCount}</span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-4 py-8">
        {/* Welcome bar */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Case Matches</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Cases matched to your practice area and state license</p>
          </div>
          <div className="flex gap-2">
            <div className="rounded-lg bg-white border border-border px-3 py-1.5 text-center">
              <p className="text-lg font-bold text-foreground">{newCount}</p>
              <p className="text-xs text-muted-foreground">New Cases</p>
            </div>
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-center">
              <p className="text-lg font-bold text-emerald-700">{interestedCount}</p>
              <p className="text-xs text-emerald-600">Interested</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-5 bg-muted rounded-lg p-1 w-fit">
          {[
            { id: "cases", label: "Case Feed", icon: <Briefcase className="h-3.5 w-3.5" /> },
            { id: "stats", label: "My Stats", icon: <BarChart3 className="h-3.5 w-3.5" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === tab.id ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "stats" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6"
          >
            {[
              { label: "Cases Reviewed", value: "47", sub: "this month" },
              { label: "Interests Sent", value: "12", sub: "this month" },
              { label: "Connections Made", value: "8", sub: "this month" },
              { label: "Avg Match Score", value: "83%", sub: "your cases" },
            ].map(stat => (
              <div key={stat.label} className="bg-white rounded-xl border border-border p-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs font-medium text-foreground mt-0.5">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Privacy Notice */}
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 mb-5 flex items-start gap-3">
          <Shield className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
          <div className="text-xs text-blue-800">
            <strong>Double-consent matching:</strong> You only see anonymous case summaries. Client contact info is shared only after both parties consent to connect. All evidence is AI-redacted.
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground shrink-0" />
          {[
            { id: "all", label: "All Cases" },
            { id: "urgent", label: "🚨 Urgent" },
            { id: "high-value", label: "⭐ High Match (85%+)" },
            { id: "interested", label: "✅ Interested" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                filter === f.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-white text-muted-foreground hover:border-muted-foreground/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Sorting */}
        <div className="flex items-center gap-2 mb-5">
          <span className="text-xs text-muted-foreground">Sort:</span>
          <Select defaultValue="match">
            <SelectTrigger className="h-7 w-auto text-xs border-border bg-white gap-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="match">Best Match First</SelectItem>
              <SelectItem value="urgent">Urgent First</SelectItem>
              <SelectItem value="value">Highest Case Value</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Case List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="h-8 w-8 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No cases match this filter right now.</p>
              </div>
            ) : (
              filtered.map(c => (
                <CaseCard
                  key={c.id}
                  case_={c}
                  onInterested={handleInterested}
                  onPass={handlePass}
                  onMoreInfo={handleMoreInfo}
                />
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Link to Triage */}
        <div className="mt-8 rounded-xl bg-white border border-border p-5 text-center">
          <p className="text-sm font-semibold text-foreground mb-1">Have a client who needs help?</p>
          <p className="text-xs text-muted-foreground mb-3">Send them to the AI Legal Triage — it classifies their case and routes them to the right lawyer.</p>
          <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
            <Link to="/legal-triage">Open AI Legal Triage <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
      </main>

      {/* Double-consent modal */}
      <AnimatePresence>
        {consentCase && (
          <ConsentModal
            onConfirm={handleConsentConfirm}
            onClose={() => setConsentCase(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
