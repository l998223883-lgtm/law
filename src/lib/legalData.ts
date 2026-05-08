// ─────────────────────────────────────────────────────────────
// Legal Platform — Shared Data & Constants
// ─────────────────────────────────────────────────────────────

export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming", "District of Columbia",
];

export const CASE_TYPES = [
  { id: "employment",      label: "Employment Dispute",    icon: "💼", desc: "Wrongful termination, discrimination, wages" },
  { id: "immigration",     label: "Immigration",           icon: "🌍", desc: "Visas, green cards, deportation, asylum" },
  { id: "contract",        label: "Contract Dispute",      icon: "📄", desc: "Breach of contract, business agreements" },
  { id: "family",          label: "Family Law",            icon: "🏡", desc: "Divorce, custody, child support" },
  { id: "housing",         label: "Housing & Tenant",      icon: "🏠", desc: "Eviction, landlord disputes" },
  { id: "criminal",        label: "Criminal Defense",      icon: "⚖️", desc: "DUI, assault, drug charges" },
  { id: "personal_injury", label: "Personal Injury",       icon: "🏥", desc: "Accidents, malpractice, slip & fall" },
  { id: "business",        label: "Business Law",          icon: "🏢", desc: "Corporate, partnerships, mergers" },
  { id: "consumer",        label: "Consumer Protection",   icon: "🛡️", desc: "Fraud, scams, product liability" },
  { id: "other",           label: "Other",                 icon: "📋", desc: "Describe your unique situation" },
];

export const LANGUAGES = [
  { code: "en", label: "English",    flag: "🇺🇸" },
  { code: "es", label: "Español",    flag: "🇪🇸" },
  { code: "zh", label: "中文",       flag: "🇨🇳" },
  { code: "fr", label: "Français",   flag: "🇫🇷" },
  { code: "pt", label: "Português",  flag: "🇧🇷" },
  { code: "ar", label: "العربية",    flag: "🇸🇦" },
  { code: "hi", label: "हिन्दी",    flag: "🇮🇳" },
  { code: "ko", label: "한국어",      flag: "🇰🇷" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "ru", label: "Русский",    flag: "🇷🇺" },
];

// ─── UI Translations ───────────────────────────────────────
export type TKey =
  | "title" | "subtitle" | "placeholder" | "step1Title" | "step2Title" | "step3Title"
  | "next" | "back" | "analyze" | "caseTypeLabel" | "stateLabel" | "urgencyLabel"
  | "budgetLabel" | "urgent" | "normal" | "costSensitive" | "flexible" | "premium"
  | "privacyTitle" | "privacyDesc" | "serviceAI" | "serviceAIDesc" | "serviceTemplate"
  | "serviceTemplateDesc" | "serviceLawyer" | "serviceLawyerDesc" | "analyzing"
  | "detectedLang" | "evidenceProtection" | "evidenceProtectionDesc" | "noTraining"
  | "encryptedStorage" | "yourCase" | "aiAnalysis" | "urgencyBadge" | "normalBadge"
  | "recommendation" | "yourRights" | "nextSteps" | "relatedLaws" | "startOver"
  | "bookConsult" | "chatFirst" | "whyRecommended" | "matchScore" | "experience"
  | "freeConsult" | "flatFee" | "hourly" | "topPick" | "goodMatch" | "budgetFriendly"
  | "viewTemplate" | "downloadGuide" | "caseClassification" | "successLikelihood"
  | "riskLevel" | "keyIssues" | "aiRecommends" | "preferredContact";

export const T: Record<string, Record<TKey, string>> = {
  en: {
    title: "AI Legal Triage",
    subtitle: "Describe your situation and get an instant analysis",
    placeholder: "Example: I was fired 2 weeks ago after reporting my manager for harassment. They claim it was due to performance but I have emails proving otherwise...",
    step1Title: "Your Situation",
    step2Title: "Case Details",
    step3Title: "Choose Your Path",
    next: "Continue",
    back: "Back",
    analyze: "Analyze Now",
    caseTypeLabel: "What type of legal issue is this?",
    stateLabel: "Which state are you in?",
    urgencyLabel: "How urgent is this?",
    budgetLabel: "What is your budget?",
    urgent: "Urgent — need help immediately",
    normal: "Normal — within a week or two",
    costSensitive: "Cost-sensitive / limited budget",
    flexible: "Flexible budget",
    premium: "Premium — best possible representation",
    privacyTitle: "Privacy Protected",
    privacyDesc: "Your case details will NEVER be used to train AI models. Evidence is redacted before any lawyer sees it.",
    serviceAI: "AI Legal Analysis",
    serviceAIDesc: "Instant AI analysis of your rights, options, and next steps — completely private.",
    serviceTemplate: "DIY Legal Templates",
    serviceTemplateDesc: "Lawyer-drafted templates, guides, and forms to resolve your case yourself.",
    serviceLawyer: "Find a Matched Lawyer",
    serviceLawyerDesc: "Get matched with vetted lawyers who specialize in your exact case type and state.",
    analyzing: "Analyzing your situation...",
    detectedLang: "Detected language:",
    evidenceProtection: "Evidence Protection",
    evidenceProtectionDesc: "Sensitive info (names, dates, companies) auto-redacted before sharing",
    noTraining: "Your data is never used to train AI models",
    encryptedStorage: "End-to-end encrypted storage",
    yourCase: "Your situation",
    aiAnalysis: "AI Case Analysis",
    urgencyBadge: "High Urgency",
    normalBadge: "Standard",
    recommendation: "AI Recommendation",
    yourRights: "Your Rights",
    nextSteps: "Recommended Next Steps",
    relatedLaws: "Relevant Laws",
    startOver: "Start Over",
    bookConsult: "Book Consultation",
    chatFirst: "Send Message",
    whyRecommended: "Why recommended",
    matchScore: "Match",
    experience: "yrs exp",
    freeConsult: "Free Consult",
    flatFee: "Flat Fee",
    hourly: "Hourly",
    topPick: "Top Pick",
    goodMatch: "Good Match",
    budgetFriendly: "Budget-Friendly",
    viewTemplate: "Use This Template",
    downloadGuide: "Download Guide",
    caseClassification: "Case Classification",
    successLikelihood: "Success Likelihood",
    riskLevel: "Risk Level",
    keyIssues: "Key Legal Issues",
    aiRecommends: "AI Recommends",
    preferredContact: "Preferred contact",
  },
  es: {
    title: "Clasificación Legal con IA",
    subtitle: "Describe tu situación y obtén un análisis instantáneo",
    placeholder: "Ejemplo: Me despidieron hace 2 semanas después de reportar acoso. Dicen que fue por rendimiento pero tengo emails que lo desmienten...",
    step1Title: "Tu Situación",
    step2Title: "Detalles del Caso",
    step3Title: "Elige Tu Camino",
    next: "Continuar",
    back: "Atrás",
    analyze: "Analizar Ahora",
    caseTypeLabel: "¿Qué tipo de problema legal es este?",
    stateLabel: "¿En qué estado estás?",
    urgencyLabel: "¿Qué tan urgente es?",
    budgetLabel: "¿Cuál es tu presupuesto?",
    urgent: "Urgente — necesito ayuda de inmediato",
    normal: "Normal — en una o dos semanas",
    costSensitive: "Presupuesto limitado",
    flexible: "Presupuesto flexible",
    premium: "Premium — la mejor representación posible",
    privacyTitle: "Privacidad Protegida",
    privacyDesc: "Los detalles de tu caso NUNCA se usarán para entrenar modelos de IA. La evidencia se redacta antes de que cualquier abogado la vea.",
    serviceAI: "Análisis Legal con IA",
    serviceAIDesc: "Análisis instantáneo de tus derechos, opciones y próximos pasos — completamente privado.",
    serviceTemplate: "Plantillas Legales DIY",
    serviceTemplateDesc: "Plantillas redactadas por abogados, guías y formularios para resolver tu caso.",
    serviceLawyer: "Encontrar un Abogado",
    serviceLawyerDesc: "Conéctate con abogados especializados en tu tipo de caso y estado.",
    analyzing: "Analizando tu situación...",
    detectedLang: "Idioma detectado:",
    evidenceProtection: "Protección de Evidencia",
    evidenceProtectionDesc: "Info sensible (nombres, fechas, empresas) se redacta automáticamente",
    noTraining: "Tus datos nunca se usan para entrenar IA",
    encryptedStorage: "Almacenamiento cifrado de extremo a extremo",
    yourCase: "Tu situación",
    aiAnalysis: "Análisis de Caso con IA",
    urgencyBadge: "Alta Urgencia",
    normalBadge: "Estándar",
    recommendation: "Recomendación de IA",
    yourRights: "Tus Derechos",
    nextSteps: "Próximos Pasos Recomendados",
    relatedLaws: "Leyes Relevantes",
    startOver: "Empezar de Nuevo",
    bookConsult: "Reservar Consulta",
    chatFirst: "Enviar Mensaje",
    whyRecommended: "Por qué se recomienda",
    matchScore: "Coincidencia",
    experience: "años exp",
    freeConsult: "Consulta Gratis",
    flatFee: "Tarifa Fija",
    hourly: "Por Hora",
    topPick: "Mejor Opción",
    goodMatch: "Buena Coincidencia",
    budgetFriendly: "Económico",
    viewTemplate: "Usar Esta Plantilla",
    downloadGuide: "Descargar Guía",
    caseClassification: "Clasificación del Caso",
    successLikelihood: "Probabilidad de Éxito",
    riskLevel: "Nivel de Riesgo",
    keyIssues: "Problemas Legales Clave",
    aiRecommends: "La IA Recomienda",
    preferredContact: "Contacto preferido",
  },
  zh: {
    title: "AI法律分诊",
    subtitle: "描述您的情况，获得即时分析",
    placeholder: "例如：我在举报经理骚扰后两周被解雇了。他们声称是绩效问题，但我有邮件可以证明事实并非如此...",
    step1Title: "您的情况",
    step2Title: "案例详情",
    step3Title: "选择您的路径",
    next: "继续",
    back: "返回",
    analyze: "立即分析",
    caseTypeLabel: "这是哪种类型的法律问题？",
    stateLabel: "您在哪个州？",
    urgencyLabel: "这有多紧急？",
    budgetLabel: "您的预算是多少？",
    urgent: "紧急 — 需要立即帮助",
    normal: "普通 — 一到两周内",
    costSensitive: "预算有限",
    flexible: "预算灵活",
    premium: "高端 — 最佳代理",
    privacyTitle: "隐私保护",
    privacyDesc: "您的案例详情绝不会用于训练AI模型。证据在律师查看之前会进行编辑处理。",
    serviceAI: "AI法律分析",
    serviceAIDesc: "即时分析您的权利、选择和建议步骤 — 完全私密。",
    serviceTemplate: "DIY法律模板",
    serviceTemplateDesc: "律师起草的模板、指南和表格，帮助您自行解决案件。",
    serviceLawyer: "找到匹配律师",
    serviceLawyerDesc: "与专门从事您具体案件类型和所在州的律师匹配。",
    analyzing: "正在分析您的情况...",
    detectedLang: "检测到的语言：",
    evidenceProtection: "证据保护",
    evidenceProtectionDesc: "敏感信息（姓名、日期、公司名称）在共享前自动编辑",
    noTraining: "您的数据从不用于训练AI模型",
    encryptedStorage: "端对端加密存储",
    yourCase: "您的情况",
    aiAnalysis: "AI案例分析",
    urgencyBadge: "高度紧急",
    normalBadge: "标准",
    recommendation: "AI推荐",
    yourRights: "您的权利",
    nextSteps: "建议的后续步骤",
    relatedLaws: "相关法律",
    startOver: "重新开始",
    bookConsult: "预约咨询",
    chatFirst: "发送消息",
    whyRecommended: "为什么推荐",
    matchScore: "匹配度",
    experience: "年经验",
    freeConsult: "免费咨询",
    flatFee: "固定费用",
    hourly: "按小时计费",
    topPick: "最佳选择",
    goodMatch: "良好匹配",
    budgetFriendly: "经济实惠",
    viewTemplate: "使用此模板",
    downloadGuide: "下载指南",
    caseClassification: "案件分类",
    successLikelihood: "成功可能性",
    riskLevel: "风险级别",
    keyIssues: "主要法律问题",
    aiRecommends: "AI建议",
    preferredContact: "首选联系方式",
  },
  fr: {
    title: "Triage Juridique IA",
    subtitle: "Décrivez votre situation et obtenez une analyse instantanée",
    placeholder: "Exemple: J'ai été licencié 2 semaines après avoir signalé mon manager pour harcèlement...",
    step1Title: "Votre Situation",
    step2Title: "Détails du Cas",
    step3Title: "Choisissez Votre Voie",
    next: "Continuer",
    back: "Retour",
    analyze: "Analyser Maintenant",
    caseTypeLabel: "Quel type de problème juridique?",
    stateLabel: "Dans quel état êtes-vous?",
    urgencyLabel: "Quel est le degré d'urgence?",
    budgetLabel: "Quel est votre budget?",
    urgent: "Urgent — besoin d'aide immédiatement",
    normal: "Normal — dans une semaine ou deux",
    costSensitive: "Budget limité",
    flexible: "Budget flexible",
    premium: "Premium — meilleure représentation",
    privacyTitle: "Confidentialité Protégée",
    privacyDesc: "Vos détails ne seront JAMAIS utilisés pour entraîner des modèles d'IA.",
    serviceAI: "Analyse Juridique IA",
    serviceAIDesc: "Analyse instantanée de vos droits et options — privé et confidentiel.",
    serviceTemplate: "Modèles Juridiques DIY",
    serviceTemplateDesc: "Modèles rédigés par des avocats pour gérer votre cas vous-même.",
    serviceLawyer: "Trouver un Avocat",
    serviceLawyerDesc: "Trouvez des avocats spécialisés dans votre type de cas.",
    analyzing: "Analyse de votre situation...",
    detectedLang: "Langue détectée:",
    evidenceProtection: "Protection des Preuves",
    evidenceProtectionDesc: "Info sensibles (noms, dates, entreprises) supprimées automatiquement",
    noTraining: "Vos données ne sont jamais utilisées pour entraîner l'IA",
    encryptedStorage: "Stockage chiffré de bout en bout",
    yourCase: "Votre situation",
    aiAnalysis: "Analyse du Cas par IA",
    urgencyBadge: "Haute Urgence",
    normalBadge: "Standard",
    recommendation: "Recommandation IA",
    yourRights: "Vos Droits",
    nextSteps: "Prochaines Étapes",
    relatedLaws: "Lois Pertinentes",
    startOver: "Recommencer",
    bookConsult: "Réserver une Consultation",
    chatFirst: "Envoyer un Message",
    whyRecommended: "Pourquoi recommandé",
    matchScore: "Correspondance",
    experience: "ans exp",
    freeConsult: "Consultation Gratuite",
    flatFee: "Forfait",
    hourly: "À l'Heure",
    topPick: "Meilleur Choix",
    goodMatch: "Bonne Correspondance",
    budgetFriendly: "Économique",
    viewTemplate: "Utiliser Ce Modèle",
    downloadGuide: "Télécharger le Guide",
    caseClassification: "Classification du Cas",
    successLikelihood: "Probabilité de Succès",
    riskLevel: "Niveau de Risque",
    keyIssues: "Problèmes Juridiques Clés",
    aiRecommends: "L'IA Recommande",
    preferredContact: "Contact préféré",
  },
  pt: {
    title: "Triagem Jurídica com IA",
    subtitle: "Descreva sua situação e obtenha uma análise instantânea",
    placeholder: "Exemplo: Fui demitido 2 semanas após relatar assédio. Alegam problemas de desempenho mas tenho emails que provam o contrário...",
    step1Title: "Sua Situação",
    step2Title: "Detalhes do Caso",
    step3Title: "Escolha Seu Caminho",
    next: "Continuar",
    back: "Voltar",
    analyze: "Analisar Agora",
    caseTypeLabel: "Que tipo de problema legal é este?",
    stateLabel: "Em qual estado você está?",
    urgencyLabel: "Quão urgente é isso?",
    budgetLabel: "Qual é o seu orçamento?",
    urgent: "Urgente — preciso de ajuda imediatamente",
    normal: "Normal — dentro de uma ou duas semanas",
    costSensitive: "Orçamento limitado",
    flexible: "Orçamento flexível",
    premium: "Premium — melhor representação",
    privacyTitle: "Privacidade Protegida",
    privacyDesc: "Os detalhes do seu caso NUNCA serão usados para treinar modelos de IA.",
    serviceAI: "Análise Jurídica com IA",
    serviceAIDesc: "Análise instantânea dos seus direitos e opções — privado e confidencial.",
    serviceTemplate: "Modelos Jurídicos DIY",
    serviceTemplateDesc: "Modelos elaborados por advogados para lidar com seu caso.",
    serviceLawyer: "Encontrar um Advogado",
    serviceLawyerDesc: "Conecte-se com advogados especializados no seu tipo de caso.",
    analyzing: "Analisando sua situação...",
    detectedLang: "Idioma detectado:",
    evidenceProtection: "Proteção de Evidências",
    evidenceProtectionDesc: "Info sensíveis (nomes, datas, empresas) redigidas automaticamente",
    noTraining: "Seus dados nunca são usados para treinar IA",
    encryptedStorage: "Armazenamento criptografado ponta a ponta",
    yourCase: "Sua situação",
    aiAnalysis: "Análise do Caso por IA",
    urgencyBadge: "Alta Urgência",
    normalBadge: "Padrão",
    recommendation: "Recomendação da IA",
    yourRights: "Seus Direitos",
    nextSteps: "Próximos Passos",
    relatedLaws: "Leis Relevantes",
    startOver: "Recomeçar",
    bookConsult: "Agendar Consulta",
    chatFirst: "Enviar Mensagem",
    whyRecommended: "Por que recomendado",
    matchScore: "Correspondência",
    experience: "anos exp",
    freeConsult: "Consulta Gratuita",
    flatFee: "Taxa Fixa",
    hourly: "Por Hora",
    topPick: "Melhor Escolha",
    goodMatch: "Boa Correspondência",
    budgetFriendly: "Econômico",
    viewTemplate: "Usar Este Modelo",
    downloadGuide: "Baixar Guia",
    caseClassification: "Classificação do Caso",
    successLikelihood: "Probabilidade de Sucesso",
    riskLevel: "Nível de Risco",
    keyIssues: "Questões Jurídicas Principais",
    aiRecommends: "A IA Recomenda",
    preferredContact: "Contato preferido",
  },
};

// Fallback to English for missing language keys
export function t(lang: string, key: TKey): string {
  return (T[lang]?.[key] ?? T.en[key]) || key;
}

// ─── Language Auto-Detection ───────────────────────────────
export function detectLanguage(text: string): string {
  if (!text || text.length < 8) return "en";
  if (/[\u4e00-\u9fff]/.test(text)) return "zh";
  if (/[\u0600-\u06ff]/.test(text)) return "ar";
  if (/[\u0900-\u097f]/.test(text)) return "hi";
  if (/[\uac00-\ud7af]/.test(text)) return "ko";
  if (/[\u0400-\u04ff]/.test(text)) return "ru";
  if (/[àáâãèéêìíòóôõùúăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text)) return "vi";
  if (/[ñ¿¡áéíóúü]/i.test(text)) return "es";
  if (/\b(je|vous|nous|il|elle|les|des|une|est|qui|que|pour)\b/i.test(text)) return "fr";
  if (/[ãõç]/i.test(text)) return "pt";
  return "en";
}

// ─── AI Analysis Data ──────────────────────────────────────
export interface CaseAnalysis {
  classification: string;
  urgencyLevel: string;
  keyIssues: string[];
  yourRights: string[];
  nextSteps: string[];
  relevantLaws: string[];
  riskLevel: "low" | "medium" | "high";
  successLikelihood: string;
  recommendation: "ai" | "template" | "lawyer";
  recommendationReason: string;
}

export const CASE_ANALYSIS: Record<string, CaseAnalysis> = {
  employment: {
    classification: "Employment Dispute — Potential Wrongful Termination / Retaliation",
    urgencyLevel: "Medium-High",
    keyIssues: [
      "Possible wrongful termination in violation of public policy",
      "Potential retaliation for a protected activity (reporting harassment)",
      "Timing of termination may establish a causal link to your complaint",
      "Employer's stated reason (performance) may be pretextual",
    ],
    yourRights: [
      "Right to file an EEOC complaint within 180–300 days of the discriminatory act",
      "Right to protection from retaliation under Title VII and state laws",
      "Right to request and receive your full personnel file from HR",
      "Right to collect unemployment benefits while disputing the termination",
      "Right to seek compensatory and punitive damages if retaliation is proven",
    ],
    nextSteps: [
      "Preserve all evidence now: emails, texts, performance reviews, HR records",
      "File an EEOC charge or state agency complaint to protect your legal rights",
      "Request your full personnel file from HR in writing within 30 days",
      "Do NOT sign any severance agreement without an attorney reviewing it",
      "Document all financial losses: lost wages, benefits, job search costs",
      "Consult an employment attorney — many offer free initial consultations",
    ],
    relevantLaws: [
      "Title VII of the Civil Rights Act (42 U.S.C. § 2000e)",
      "Anti-retaliation provisions — OSHA, NLRA, Sarbanes-Oxley",
      "State wrongful termination statutes (vary by state)",
      "At-will employment exceptions: public policy, implied contract",
    ],
    riskLevel: "medium",
    successLikelihood: "Moderate — strengthened by timing of termination post-complaint",
    recommendation: "lawyer",
    recommendationReason: "Retaliation claims are legally complex and time-sensitive. An employment attorney can preserve evidence, file the EEOC charge correctly, and significantly increase your settlement outcome.",
  },
  immigration: {
    classification: "Immigration Matter — Requires Immediate Attention",
    urgencyLevel: "High",
    keyIssues: [
      "Immigration matters have strict, non-waivable deadlines",
      "Incorrect filings can result in permanent bars or deportation",
      "Both federal (USCIS) and immigration court jurisdictions may apply",
      "Status violations may affect future visa/green card eligibility",
    ],
    yourRights: [
      "Right to apply for asylum if you face persecution in your home country",
      "Right to due process in all immigration proceedings",
      "Right to retain and consult with an attorney at any stage",
      "Right to appeal immigration court decisions to the BIA",
      "Right to request a bond hearing if detained",
    ],
    nextSteps: [
      "Do NOT ignore any notices from USCIS, ICE, or immigration courts",
      "Gather all immigration documents, entry records, and visa history",
      "Note all deadlines carefully — missing them can be case-ending",
      "Contact an immigration attorney immediately — this week if possible",
      "Do not travel outside the US without consulting an attorney first",
    ],
    relevantLaws: [
      "Immigration and Nationality Act (INA)",
      "Asylum law (8 U.S.C. § 1158)",
      "DACA regulations (if applicable)",
      "Deferred Action policies and executive orders",
    ],
    riskLevel: "high",
    successLikelihood: "Varies significantly by specific circumstances and case type",
    recommendation: "lawyer",
    recommendationReason: "Immigration law is extremely specialized. Errors are often permanent and irreversible. We strongly recommend consulting a licensed immigration attorney immediately.",
  },
  contract: {
    classification: "Contract Dispute — Breach of Agreement",
    urgencyLevel: "Medium",
    keyIssues: [
      "Potential breach of written or oral contract terms",
      "Damages may include direct losses and consequential damages",
      "Statute of limitations applies (typically 4–6 years for written contracts)",
      "Contract may contain arbitration or jurisdiction clauses",
    ],
    yourRights: [
      "Right to demand specific performance of contract terms",
      "Right to seek compensatory damages for breach",
      "Right to cancel the contract (rescission) in cases of fraud or misrepresentation",
      "Right to recover attorney fees if the contract includes a fee-shifting clause",
    ],
    nextSteps: [
      "Locate and review the full contract — all pages, exhibits, and addenda",
      "Document all breaches and losses with dates and dollar amounts",
      "Send a formal demand letter via certified mail before filing suit",
      "Check if the contract requires mediation or arbitration before court",
      "Preserve all communications related to the contract and breach",
    ],
    relevantLaws: [
      "Uniform Commercial Code (UCC) — for goods contracts",
      "Restatement (Second) of Contracts — general principles",
      "State-specific contract statutes of limitations",
      "CISG — if international parties are involved",
    ],
    riskLevel: "medium",
    successLikelihood: "Moderate to High — depends on contract clarity and evidence",
    recommendation: "template",
    recommendationReason: "For straightforward contract disputes under $10,000, a well-drafted demand letter often resolves the matter. Our templates can help you do this yourself.",
  },
  family: {
    classification: "Family Law Matter",
    urgencyLevel: "Medium",
    keyIssues: [
      "Child custody and support arrangements require court approval",
      "Division of marital assets depends on state equitable distribution rules",
      "Domestic violence situations require immediate protective orders",
      "Spousal support eligibility varies significantly by state",
    ],
    yourRights: [
      "Right to seek an equitable share of marital assets",
      "Right to request child custody and visitation arrangements",
      "Right to seek child support based on state guidelines",
      "Right to petition for spousal support (alimony) based on need",
      "Right to an emergency protective order if domestic violence is involved",
    ],
    nextSteps: [
      "Document all marital assets, debts, and financial accounts",
      "Keep records of all communications with your spouse/partner",
      "Prioritize your children's safety — seek a protective order if needed",
      "Consult a family law attorney before signing any separation agreements",
      "Do not relocate children without court approval or written consent",
    ],
    relevantLaws: [
      "Uniform Child Custody Jurisdiction and Enforcement Act (UCCJEA)",
      "State domestic relations / family code",
      "Child Support Enforcement Act",
      "Violence Against Women Act (VAWA) — if domestic violence applies",
    ],
    riskLevel: "medium",
    successLikelihood: "Highly situation-dependent — mediation recommended when possible",
    recommendation: "lawyer",
    recommendationReason: "Family law matters, especially those involving children, have long-lasting consequences. An experienced family law attorney protects your rights and your children's best interests.",
  },
  housing: {
    classification: "Housing & Tenant Dispute",
    urgencyLevel: "High",
    keyIssues: [
      "Eviction timelines are short — you may have only days to respond",
      "Landlord must follow strict legal procedures for eviction",
      "Habitability issues may give you rent withholding rights",
      "Illegal lockouts or utility shutoffs are unlawful in most states",
    ],
    yourRights: [
      "Right to a habitable living space (implied warranty of habitability)",
      "Right to receive proper written notice before eviction proceedings",
      "Right to appear and defend yourself in eviction court",
      "Right to return of your security deposit minus documented deductions",
      "Right to be free from housing discrimination (Fair Housing Act)",
    ],
    nextSteps: [
      "Read any eviction notice immediately — response deadlines are very short",
      "Document all housing condition issues with dated photos and videos",
      "Send any complaints to your landlord in writing (certified mail)",
      "Contact a local legal aid organization — many offer free eviction help",
      "Never abandon your unit without legal advice — it can waive your rights",
    ],
    relevantLaws: [
      "Fair Housing Act (42 U.S.C. § 3604)",
      "State landlord-tenant statutes",
      "State eviction moratorium laws (if applicable)",
      "Local rent control ordinances",
    ],
    riskLevel: "high",
    successLikelihood: "High if proper procedures were not followed by landlord",
    recommendation: "template",
    recommendationReason: "Tenant rights are well-defined. Our templates include formal response letters, habitability complaint notices, and security deposit demand letters.",
  },
  criminal: {
    classification: "Criminal Defense Matter — Immediate Action Required",
    urgencyLevel: "High",
    keyIssues: [
      "Criminal charges carry potential jail/prison time, fines, and record",
      "Evidence collection and witness statements must happen immediately",
      "Statutory speedy trial rights may apply in your jurisdiction",
      "Prior record significantly affects sentencing outcomes",
    ],
    yourRights: [
      "Right to remain silent — do not speak to police without an attorney",
      "Right to an attorney (public defender if you cannot afford one)",
      "Right to a speedy and public trial by jury",
      "Right to confront witnesses against you",
      "Right to be presumed innocent until proven guilty",
    ],
    nextSteps: [
      "Stop talking to police, investigators, or prosecutors immediately",
      "Write down everything you remember about the incident right now",
      "Contact a criminal defense attorney before your next court date",
      "Do not contact witnesses, alleged victims, or co-defendants",
      "Attend all court hearings — failure to appear results in warrant",
    ],
    relevantLaws: [
      "4th Amendment (unreasonable searches and seizures)",
      "5th Amendment (right to remain silent)",
      "6th Amendment (right to counsel, speedy trial, jury trial)",
      "State criminal code statutes specific to the charged offense",
    ],
    riskLevel: "high",
    successLikelihood: "Highly dependent on evidence and representation quality",
    recommendation: "lawyer",
    recommendationReason: "Criminal defense is not a DIY situation. The stakes — your freedom, career, and future — require experienced legal representation immediately.",
  },
  personal_injury: {
    classification: "Personal Injury Claim",
    urgencyLevel: "Medium",
    keyIssues: [
      "Statute of limitations typically 2–3 years from date of injury",
      "Insurance companies will attempt to minimize your settlement",
      "Medical documentation is critical — do not delay treatment",
      "Comparative negligence rules may reduce your recovery",
    ],
    yourRights: [
      "Right to seek compensation for medical expenses, past and future",
      "Right to seek lost wages and loss of earning capacity",
      "Right to compensation for pain and suffering",
      "Right to hire an attorney on contingency — no upfront cost",
      "Right to reject insurance settlement offers and negotiate",
    ],
    nextSteps: [
      "Seek medical treatment immediately — create a documented record",
      "Photograph all injuries, the accident scene, and any property damage",
      "Collect witness names and contact information",
      "Report the incident to insurance — but do not give a recorded statement",
      "Preserve all medical bills, receipts, and evidence of lost income",
    ],
    relevantLaws: [
      "State negligence and tort law",
      "Comparative/contributory negligence rules",
      "Dram shop laws (if alcohol was involved)",
      "Workers' Compensation Act (if work-related)",
    ],
    riskLevel: "medium",
    successLikelihood: "Moderate to High — especially with strong medical documentation",
    recommendation: "lawyer",
    recommendationReason: "Personal injury attorneys work on contingency (no win, no fee). They consistently secure 3–5x more than unrepresented claimants. We recommend consulting one before speaking to any insurer.",
  },
  business: {
    classification: "Business / Commercial Law Matter",
    urgencyLevel: "Medium",
    keyIssues: [
      "Business disputes involve multiple legal theories and parties",
      "Trade secrets, non-competes, and IP issues may be implicated",
      "Corporate liability exposure depends on business structure",
      "Injunctive relief may be available for immediate harm",
    ],
    yourRights: [
      "Right to enforce contracts and business agreements",
      "Right to protect trade secrets under the Defend Trade Secrets Act",
      "Right to seek injunctive relief to stop ongoing harm",
      "Rights as a shareholder or partner under operating/shareholder agreements",
    ],
    nextSteps: [
      "Secure all business records, contracts, and communications now",
      "Review your business formation documents (LLC agreement, bylaws, etc.)",
      "Avoid destroying any documents — even ones that seem unhelpful",
      "Consult a business attorney before responding to any legal demands",
      "Consider whether alternative dispute resolution (mediation) is faster/cheaper",
    ],
    relevantLaws: [
      "Uniform Commercial Code (UCC)",
      "Defend Trade Secrets Act (DTSA)",
      "State business corporation act",
      "Securities laws (if investors are involved)",
    ],
    riskLevel: "medium",
    successLikelihood: "Varies by specific facts and contract terms",
    recommendation: "lawyer",
    recommendationReason: "Business disputes often involve significant financial exposure. An experienced business attorney can assess risk, explore settlement options, and protect your company's interests.",
  },
  consumer: {
    classification: "Consumer Protection Matter",
    urgencyLevel: "Medium",
    keyIssues: [
      "State and federal consumer protection laws provide strong remedies",
      "Class actions may be available if others were similarly harmed",
      "Statute of limitations varies by state (typically 3–4 years)",
      "Some cases qualify for attorney fee recovery",
    ],
    yourRights: [
      "Right to accurate and truthful advertising under FTC Act",
      "Right to dispute inaccurate credit report entries (FCRA)",
      "Right to cancel certain contracts within 3 days (FTC Cooling-Off Rule)",
      "Right to a refund for defective products (Magnuson-Moss Warranty Act)",
      "Right to recover actual damages, statutory damages, and attorney fees",
    ],
    nextSteps: [
      "Document all transactions with receipts, contracts, and communications",
      "File a complaint with the FTC, state AG, and CFPB (for financial products)",
      "Send a demand letter to the company before filing suit",
      "Check if the company is subject to any existing class action settlements",
      "Contact your state's consumer protection office for free guidance",
    ],
    relevantLaws: [
      "FTC Act Section 5 (unfair/deceptive practices)",
      "State consumer protection statutes (UDAP laws)",
      "Fair Credit Reporting Act (FCRA)",
      "Truth in Lending Act (TILA)",
    ],
    riskLevel: "low",
    successLikelihood: "Moderate to High — well-established consumer protection framework",
    recommendation: "template",
    recommendationReason: "Many consumer protection cases can be resolved with a formal demand letter or regulatory complaint. Our templates help you do this effectively.",
  },
  other: {
    classification: "General Legal Matter — Requires Further Classification",
    urgencyLevel: "Medium",
    keyIssues: [
      "Specific legal issues require further information to classify accurately",
      "Multiple areas of law may overlap in your situation",
      "Applicable statutes of limitations may be running",
    ],
    yourRights: [
      "Right to access the legal system and seek representation",
      "Right to consult with an attorney before taking any legal action",
      "Right to file pro se (without an attorney) in most courts",
    ],
    nextSteps: [
      "Document your situation in writing with all relevant dates and facts",
      "Consult with a general practice attorney for initial guidance",
      "Contact your local bar association for a referral",
      "Explore legal aid if cost is a barrier",
    ],
    relevantLaws: [
      "Depends on the specific nature of your legal matter",
    ],
    riskLevel: "medium",
    successLikelihood: "Cannot be assessed without further case details",
    recommendation: "lawyer",
    recommendationReason: "Given the unique nature of your situation, we recommend an initial consultation with an attorney to properly classify your case and understand your options.",
  },
};

// ─── Templates by Case Type ────────────────────────────────
export interface LegalTemplate {
  id: string;
  title: string;
  description: string;
  type: "letter" | "form" | "guide" | "checklist";
  complexity: "simple" | "moderate" | "complex";
  pages: number;
}

export const TEMPLATES_BY_CASE: Record<string, LegalTemplate[]> = {
  employment: [
    { id: "et1", title: "EEOC Complaint Filing Guide", description: "Step-by-step guide to filing an EEOC charge for discrimination or retaliation", type: "guide", complexity: "moderate", pages: 8 },
    { id: "et2", title: "Wrongful Termination Demand Letter", description: "Formal demand letter to employer asserting wrongful termination claim", type: "letter", complexity: "moderate", pages: 3 },
    { id: "et3", title: "Evidence Collection Checklist", description: "What to preserve, gather, and organize before consulting an attorney", type: "checklist", complexity: "simple", pages: 2 },
    { id: "et4", title: "Severance Agreement Review Checklist", description: "Key clauses to scrutinize before signing any severance or release agreement", type: "checklist", complexity: "moderate", pages: 4 },
  ],
  housing: [
    { id: "ht1", title: "Tenant Response to Eviction Notice", description: "Formal legal response letter to contest an eviction notice", type: "letter", complexity: "moderate", pages: 3 },
    { id: "ht2", title: "Habitability Complaint Letter", description: "Written notice to landlord demanding repair of unsafe conditions", type: "letter", complexity: "simple", pages: 2 },
    { id: "ht3", title: "Security Deposit Demand Letter", description: "Formal demand for return of security deposit with legal citations", type: "letter", complexity: "simple", pages: 2 },
    { id: "ht4", title: "Tenant Rights Summary by State", description: "Know your rights: state-specific eviction procedures and protections", type: "guide", complexity: "simple", pages: 5 },
  ],
  consumer: [
    { id: "ct1", title: "Consumer Demand Letter", description: "Professional demand letter to company for refund or remedy", type: "letter", complexity: "simple", pages: 2 },
    { id: "ct2", title: "Credit Dispute Letter (FCRA)", description: "Formal dispute letter to credit bureaus for inaccurate information", type: "letter", complexity: "simple", pages: 2 },
    { id: "ct3", title: "Small Claims Court Filing Guide", description: "How to file and win in small claims court without an attorney", type: "guide", complexity: "moderate", pages: 10 },
    { id: "ct4", title: "FTC/CFPB Complaint Filing Guide", description: "How to file an effective complaint with federal regulators", type: "guide", complexity: "simple", pages: 4 },
  ],
  contract: [
    { id: "co1", title: "Contract Breach Demand Letter", description: "Formal notice of breach and demand for performance or damages", type: "letter", complexity: "moderate", pages: 3 },
    { id: "co2", title: "Settlement Agreement Template", description: "Mutual release and settlement agreement for resolving contract disputes", type: "form", complexity: "moderate", pages: 4 },
    { id: "co3", title: "Breach of Contract Evidence Organizer", description: "Organize your facts, timeline, and damages for maximum impact", type: "checklist", complexity: "simple", pages: 3 },
  ],
  other: [
    { id: "ot1", title: "Legal Situation Documentation Guide", description: "How to document your situation effectively before meeting an attorney", type: "guide", complexity: "simple", pages: 4 },
    { id: "ot2", title: "Attorney Consultation Preparation Checklist", description: "Maximize your attorney meeting — questions to ask, docs to bring", type: "checklist", complexity: "simple", pages: 2 },
  ],
};

// ─── Mock Lawyers ──────────────────────────────────────────
export interface MockLawyer {
  id: string;
  initials: string;
  name: string;
  specialty: string;
  state: string;
  yearsExp: number;
  languages: string[];
  pricingModel: string;
  priceRange: string;
  responseTime: string;
  rating: number;
  reviewCount: number;
  matchScore: number;
  whyRecommended: string[];
  badge: "topPick" | "goodMatch" | "budgetFriendly";
  color: "blue" | "green" | "orange";
  caseTypes: string[];
}

export const MOCK_LAWYERS_BY_CASE: Record<string, MockLawyer[]> = {
  employment: [
    {
      id: "l1", initials: "SC", name: "Sarah Chen",
      specialty: "Employment Law", state: "California",
      yearsExp: 12, languages: ["English", "Mandarin"],
      pricingModel: "Flat Fee", priceRange: "$2,500 – $5,000",
      responseTime: "< 24 hrs", rating: 4.9, reviewCount: 127, matchScore: 95,
      whyRecommended: ["Employment law specialist with 12 yrs experience", "Licensed in your state", "Flat fee — no surprise billing", "Responds within 24 hours"],
      badge: "topPick", color: "blue", caseTypes: ["employment", "civil_rights"],
    },
    {
      id: "l2", initials: "MR", name: "Marcus Rodriguez",
      specialty: "Employment & Civil Rights", state: "California",
      yearsExp: 8, languages: ["English", "Spanish"],
      pricingModel: "Hourly", priceRange: "$350/hr",
      responseTime: "< 48 hrs", rating: 4.7, reviewCount: 89, matchScore: 82,
      whyRecommended: ["Strong employment + retaliation track record", "Bilingual — English & Spanish", "Handled similar wrongful termination cases"],
      badge: "goodMatch", color: "green", caseTypes: ["employment", "discrimination"],
    },
    {
      id: "l3", initials: "AP", name: "Anna Patel",
      specialty: "Employment Law", state: "California",
      yearsExp: 5, languages: ["English", "Hindi", "Gujarati"],
      pricingModel: "Flat Fee", priceRange: "$1,500 – $3,000",
      responseTime: "< 72 hrs", rating: 4.5, reviewCount: 43, matchScore: 71,
      whyRecommended: ["Cost-effective flat fee option", "Multilingual support", "Employment law focused"],
      badge: "budgetFriendly", color: "orange", caseTypes: ["employment"],
    },
  ],
  immigration: [
    {
      id: "l4", initials: "JL", name: "Jennifer Liu",
      specialty: "Immigration Law", state: "New York",
      yearsExp: 15, languages: ["English", "Mandarin", "Cantonese"],
      pricingModel: "Flat Fee", priceRange: "$3,000 – $8,000",
      responseTime: "< 24 hrs", rating: 4.9, reviewCount: 203, matchScore: 97,
      whyRecommended: ["15 years immigration law experience", "Former USCIS officer", "Speaks Mandarin & Cantonese", "Urgent cases prioritized"],
      badge: "topPick", color: "blue", caseTypes: ["immigration"],
    },
    {
      id: "l5", initials: "RA", name: "Roberto Alvarez",
      specialty: "Immigration & Asylum", state: "Texas",
      yearsExp: 9, languages: ["English", "Spanish"],
      pricingModel: "Hourly", priceRange: "$275/hr",
      responseTime: "< 48 hrs", rating: 4.8, reviewCount: 156, matchScore: 88,
      whyRecommended: ["Asylum specialist", "Fluent Spanish speaker", "Deportation defense experience"],
      badge: "goodMatch", color: "green", caseTypes: ["immigration", "asylum"],
    },
    {
      id: "l6", initials: "FK", name: "Fatima Khan",
      specialty: "Immigration Law", state: "Illinois",
      yearsExp: 6, languages: ["English", "Urdu", "Arabic"],
      pricingModel: "Flat Fee", priceRange: "$2,000 – $4,500",
      responseTime: "< 48 hrs", rating: 4.6, reviewCount: 78, matchScore: 74,
      whyRecommended: ["Arabic & Urdu speaker", "Affordable flat fee", "Family immigration focus"],
      badge: "budgetFriendly", color: "orange", caseTypes: ["immigration", "family"],
    },
  ],
  family: [
    {
      id: "l7", initials: "KW", name: "Karen Williams",
      specialty: "Family Law & Mediation", state: "Florida",
      yearsExp: 18, languages: ["English"],
      pricingModel: "Hourly", priceRange: "$400/hr",
      responseTime: "< 24 hrs", rating: 4.9, reviewCount: 312, matchScore: 96,
      whyRecommended: ["18 years family law experience", "Certified mediator", "Child custody specialist", "Strong track record in contested divorces"],
      badge: "topPick", color: "blue", caseTypes: ["family", "custody"],
    },
    {
      id: "l8", initials: "DT", name: "David Thompson",
      specialty: "Divorce & Family Law", state: "Texas",
      yearsExp: 11, languages: ["English", "Spanish"],
      pricingModel: "Flat Fee", priceRange: "$2,500 – $6,000",
      responseTime: "< 48 hrs", rating: 4.7, reviewCount: 189, matchScore: 83,
      whyRecommended: ["Flat fee divorce packages", "Asset division specialist", "Collaborative divorce approach"],
      badge: "goodMatch", color: "green", caseTypes: ["family"],
    },
    {
      id: "l9", initials: "ML", name: "Maria Lopez",
      specialty: "Family Law", state: "California",
      yearsExp: 4, languages: ["English", "Spanish", "Portuguese"],
      pricingModel: "Hourly", priceRange: "$200/hr",
      responseTime: "< 72 hrs", rating: 4.4, reviewCount: 52, matchScore: 68,
      whyRecommended: ["Budget-friendly rates", "Trilingual attorney", "Compassionate approach"],
      badge: "budgetFriendly", color: "orange", caseTypes: ["family"],
    },
  ],
};

// Default lawyers for case types without specific data
export const DEFAULT_LAWYERS: MockLawyer[] = [
  {
    id: "dl1", initials: "JM", name: "James Morrison",
    specialty: "General Civil Litigation", state: "Multi-state",
    yearsExp: 20, languages: ["English"],
    pricingModel: "Hourly", priceRange: "$300 – $450/hr",
    responseTime: "< 48 hrs", rating: 4.8, reviewCount: 245, matchScore: 88,
    whyRecommended: ["20 years civil litigation experience", "Handles diverse case types", "Strong trial record", "Free initial consultation"],
    badge: "topPick", color: "blue", caseTypes: [],
  },
  {
    id: "dl2", initials: "SB", name: "Sophia Brown",
    specialty: "Civil Rights & General Law", state: "Multi-state",
    yearsExp: 12, languages: ["English", "French"],
    pricingModel: "Flat Fee", priceRange: "$1,500 – $4,000",
    responseTime: "< 48 hrs", rating: 4.6, reviewCount: 134, matchScore: 78,
    whyRecommended: ["Flat fee predictable billing", "Bilingual English/French", "Client-centered approach"],
    badge: "goodMatch", color: "green", caseTypes: [],
  },
  {
    id: "dl3", initials: "TC", name: "Thomas Chen",
    specialty: "General Practice", state: "Multi-state",
    yearsExp: 7, languages: ["English", "Mandarin"],
    pricingModel: "Hourly", priceRange: "$175 – $250/hr",
    responseTime: "< 72 hrs", rating: 4.3, reviewCount: 67, matchScore: 65,
    whyRecommended: ["Very affordable rates", "Bilingual support", "Flexible payment plans"],
    badge: "budgetFriendly", color: "orange", caseTypes: [],
  },
];

export function getLawyers(caseType: string): MockLawyer[] {
  return MOCK_LAWYERS_BY_CASE[caseType] || DEFAULT_LAWYERS;
}
