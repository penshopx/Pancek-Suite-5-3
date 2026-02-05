import { z } from "zod";

// Export auth models for Replit Auth
export * from "./models/auth";

// Export chat models for AI chat
export * from "./models/chat";

// Export payment models
export * from "./models/payment";

// ============ PLATFORM GENERIK ============

// Business Phases - Fase bisnis dimana Mini Apps dibutuhkan
export const businessPhases = [
  { id: "teknis", name: "Fase Teknis", description: "Tools untuk pelaksanaan teknis pekerjaan", icon: "Wrench" },
  { id: "operasional", name: "Fase Operasional", description: "Aplikasi untuk kelancaran operasi harian", icon: "Settings" },
  { id: "produksi", name: "Fase Produksi", description: "Mini apps untuk efisiensi proses produksi", icon: "Factory" },
  { id: "manajerial", name: "Fase Manajerial", description: "Tools untuk pengambilan keputusan dan kontrol", icon: "BarChart3" },
  { id: "marketing", name: "Fase Marketing", description: "Aplikasi untuk percepatan pemasaran", icon: "Megaphone" },
] as const;

export type BusinessPhaseId = typeof businessPhases[number]["id"];

// Domain - 5 Domain Utama
export const domains = [
  { id: "legalitas", name: "Legalitas", description: "Dokumen legal dan badan usaha", icon: "Scale" },
  { id: "perijinan", name: "Perijinan", description: "Izin operasional dan usaha", icon: "FileCheck" },
  { id: "sertifikasi", name: "Sertifikasi", description: "Sertifikasi sistem dan kompetensi", icon: "Award" },
  { id: "tender", name: "Tender", description: "Pengadaan dan lelang", icon: "Briefcase" },
  { id: "operasional", name: "Operasional", description: "Operasional dan produksi harian", icon: "Settings" },
] as const;

export type DomainId = typeof domains[number]["id"];

// ============ PRODUCT ECOSYSTEM ============

// Product Categories - 6 kategori utama produk digital
export const productCategories = [
  { id: "mini-apps", name: "Mini Apps", description: "Aplikasi web interaktif untuk proses spesifik", icon: "Sparkles", color: "bg-blue-500" },
  { id: "builders", name: "Builders", description: "Generator dokumen dan konten berbasis AI", icon: "Hammer", color: "bg-violet-500" },
  { id: "e-courses", name: "E-Courses", description: "Pelatihan online terstruktur", icon: "GraduationCap", color: "bg-emerald-500" },
  { id: "chatbots", name: "Chatbots", description: "Asisten AI pakar per bidang", icon: "MessageSquare", color: "bg-amber-500" },
  { id: "analyzers", name: "Analyzers", description: "Tools analisis dan diagnostik", icon: "BarChart2", color: "bg-pink-500" },
  { id: "e-books", name: "E-Books", description: "Buku digital dan panduan", icon: "BookOpen", color: "bg-cyan-500" },
] as const;

export type ProductCategoryId = typeof productCategories[number]["id"];

// Builder Clusters - 12 Klaster dari Mega Blueprint
export const builderClusters = [
  { id: "content", name: "Konten (Content Creation)", letter: "A", count: 20, icon: "PenTool", domainMapping: ["operasional"] },
  { id: "document", name: "Dokumen Profesional", letter: "B", count: 20, icon: "FileText", domainMapping: ["legalitas", "operasional"] },
  { id: "learning", name: "Pembelajaran & Pelatihan", letter: "C", count: 20, icon: "GraduationCap", domainMapping: ["sertifikasi", "operasional"] },
  { id: "construction", name: "Konstruksi, Proyek & Teknik", letter: "D", count: 20, icon: "Building2", domainMapping: ["tender", "operasional"] },
  { id: "certification", name: "Sertifikasi & Profesi", letter: "E", count: 15, icon: "Award", domainMapping: ["sertifikasi"] },
  { id: "compliance", name: "SMAP, ISO, Audit & Compliance", letter: "F", count: 15, icon: "Shield", domainMapping: ["sertifikasi", "operasional"] },
  { id: "hr", name: "HR, Organisasi & Performa", letter: "G", count: 15, icon: "Users", domainMapping: ["operasional"] },
  { id: "analytics", name: "Analytics, Checkers & Diagnostic", letter: "H", count: 15, icon: "BarChart2", domainMapping: ["tender", "operasional"] },
  { id: "chatbot", name: "Chatbot, Agent & Knowledge AI", letter: "I", count: 10, icon: "MessageSquare", domainMapping: ["sertifikasi", "operasional"] },
  { id: "tools", name: "Mini Apps & Tools", letter: "J", count: 15, icon: "Wrench", domainMapping: ["operasional"] },
  { id: "marketing", name: "Branding, Marketing & Sales", letter: "K", count: 20, icon: "Megaphone", domainMapping: ["operasional"] },
  { id: "business", name: "Bisnis, Strategi & Finansial", letter: "L", count: 20, icon: "Briefcase", domainMapping: ["legalitas", "operasional"] },
] as const;

export type BuilderClusterId = typeof builderClusters[number]["id"];

// Sample Builder Products from Mega Blueprint
export interface BuilderProduct {
  id: string;
  name: string;
  clusterId: BuilderClusterId;
  description: string;
  domainIds: DomainId[];
  industryIds: string[] | "all";
  status: "active" | "coming-soon" | "beta";
  icon: string;
}

// Sample builders from each cluster
export const builderProducts: BuilderProduct[] = [
  // Klaster A - Content
  { id: "ebook-builder", name: "Ebook Builder", clusterId: "content", description: "Generator ebook profesional", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "BookOpen" },
  { id: "slide-deck-builder", name: "Slide Deck Builder", clusterId: "content", description: "Pembuat presentasi otomatis", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "Presentation" },
  { id: "script-video-builder", name: "Script Video Builder", clusterId: "content", description: "Generator naskah video", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "Video" },
  
  // Klaster B - Document
  { id: "sop-builder", name: "SOP Builder", clusterId: "document", description: "Generator Standard Operating Procedure", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "FileText" },
  { id: "tor-builder", name: "TOR Builder", clusterId: "document", description: "Generator Terms of Reference", domainIds: ["tender"], industryIds: "all", status: "coming-soon", icon: "FileCheck" },
  { id: "proposal-builder", name: "Proposal Builder", clusterId: "document", description: "Generator proposal proyek", domainIds: ["tender"], industryIds: "all", status: "coming-soon", icon: "FileSignature" },
  { id: "contract-builder", name: "Contract Builder", clusterId: "document", description: "Generator kontrak kerja", domainIds: ["legalitas"], industryIds: "all", status: "coming-soon", icon: "Handshake" },
  
  // Klaster C - Learning
  { id: "silabus-builder", name: "Silabus Builder", clusterId: "learning", description: "Generator silabus pelatihan", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "ListChecks" },
  { id: "quiz-builder", name: "Quiz Builder", clusterId: "learning", description: "Generator soal dan quiz", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "HelpCircle" },
  { id: "bank-soal-builder", name: "Bank Soal Builder", clusterId: "learning", description: "Generator bank soal ujian", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "Database" },
  
  // Klaster D - Construction
  { id: "rab-builder", name: "RAB Builder", clusterId: "construction", description: "Generator Rencana Anggaran Biaya", domainIds: ["tender"], industryIds: ["konstruksi"], status: "coming-soon", icon: "Calculator" },
  { id: "time-schedule-builder", name: "Time Schedule Builder", clusterId: "construction", description: "Generator jadwal proyek", domainIds: ["operasional"], industryIds: ["konstruksi"], status: "coming-soon", icon: "Calendar" },
  { id: "daily-report-builder", name: "Daily Report Builder", clusterId: "construction", description: "Generator laporan harian proyek", domainIds: ["operasional"], industryIds: ["konstruksi"], status: "coming-soon", icon: "ClipboardList" },
  
  // Klaster E - Certification
  { id: "uji-kompetensi-builder", name: "Uji Kompetensi Builder", clusterId: "certification", description: "Generator materi uji kompetensi", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "Award" },
  { id: "portofolio-builder", name: "Portofolio Builder", clusterId: "certification", description: "Generator portofolio kompetensi", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "FolderOpen" },
  
  // Klaster F - Compliance
  { id: "smap-compliance-builder", name: "SMAP Compliance Builder", clusterId: "compliance", description: "Generator dokumen kepatuhan SMAP", domainIds: ["sertifikasi"], industryIds: ["manajemen-iso"], status: "coming-soon", icon: "Shield" },
  { id: "audit-checklist-builder", name: "Audit Checklist Builder", clusterId: "compliance", description: "Generator checklist audit", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "CheckSquare" },
  
  // Klaster G - HR
  { id: "job-desc-builder", name: "Job Description Builder", clusterId: "hr", description: "Generator deskripsi jabatan", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "UserCheck" },
  { id: "kpi-builder", name: "KPI Builder", clusterId: "hr", description: "Generator Key Performance Indicator", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "Target" },
  
  // Klaster H - Analytics
  { id: "tender-analyzer", name: "Tender Analyzer", clusterId: "analytics", description: "Analisis kelayakan tender", domainIds: ["tender"], industryIds: "all", status: "coming-soon", icon: "Search" },
  { id: "gap-analysis-builder", name: "Gap Analysis Builder", clusterId: "analytics", description: "Generator analisis kesenjangan", domainIds: ["sertifikasi"], industryIds: "all", status: "coming-soon", icon: "GitCompare" },
  
  // Klaster I - Chatbot
  { id: "pakar-smap-bot", name: "Pakar SMAP Bot", clusterId: "chatbot", description: "Asisten AI pakar SMAP/ISO 37001", domainIds: ["sertifikasi"], industryIds: ["manajemen-iso"], status: "coming-soon", icon: "Bot" },
  { id: "pakar-tender-bot", name: "Pakar Tender Bot", clusterId: "chatbot", description: "Asisten AI pakar tender", domainIds: ["tender"], industryIds: "all", status: "coming-soon", icon: "Bot" },
  
  // Klaster J - Tools
  { id: "calculator-builder", name: "Calculator Builder", clusterId: "tools", description: "Generator kalkulator kustom", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "Calculator" },
  { id: "dashboard-generator", name: "Dashboard Generator", clusterId: "tools", description: "Generator dashboard monitoring", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "LayoutDashboard" },
  
  // Klaster K - Marketing
  { id: "landing-page-builder", name: "Landing Page Builder", clusterId: "marketing", description: "Generator landing page", domainIds: ["operasional"], industryIds: "all", status: "coming-soon", icon: "Globe" },
  { id: "company-profile-builder", name: "Company Profile Builder", clusterId: "marketing", description: "Generator profil perusahaan", domainIds: ["legalitas"], industryIds: "all", status: "coming-soon", icon: "Building" },
  
  // Klaster L - Business
  { id: "business-plan-builder", name: "Business Plan Builder", clusterId: "business", description: "Generator rencana bisnis", domainIds: ["legalitas"], industryIds: "all", status: "coming-soon", icon: "FileSpreadsheet" },
  { id: "feasibility-study-builder", name: "Feasibility Study Builder", clusterId: "business", description: "Generator studi kelayakan", domainIds: ["tender"], industryIds: "all", status: "coming-soon", icon: "Search" },
];

// Platform Statistics
export interface PlatformStats {
  totalMiniApps: number;
  activeMiniApps: number;
  totalBuilders: number;
  activeBuilders: number;
  totalIndustries: number;
  totalDomains: number;
  totalClusters: number;
  potentialProducts: number; // 5 domains x 50 industries x 6 product types
}

// Industri/Profesi - Sample dari ~50 industri
export const industries = [
  { id: "manajemen-iso", name: "Manajemen ISO", ministry: "Kementerian Perindustrian", icon: "Shield" },
  { id: "konstruksi", name: "Konstruksi", ministry: "Kementerian PUPR", icon: "Building2" },
  { id: "ketenagalistrikan", name: "Ketenagalistrikan", ministry: "Kementerian ESDM", icon: "Zap" },
  { id: "migas", name: "Minyak dan Gas", ministry: "Kementerian ESDM", icon: "Fuel" },
  { id: "pertambangan", name: "Pertambangan", ministry: "Kementerian ESDM", icon: "Mountain" },
  { id: "kesehatan", name: "Kesehatan", ministry: "Kementerian Kesehatan", icon: "Heart" },
  { id: "umkm", name: "UMKM", ministry: "Kementerian Koperasi & UKM", icon: "Store" },
  { id: "perbankan", name: "Perbankan", ministry: "OJK", icon: "Landmark" },
  { id: "pendidikan", name: "Pendidikan", ministry: "Kementerian Pendidikan", icon: "GraduationCap" },
  { id: "pariwisata", name: "Pariwisata", ministry: "Kementerian Pariwisata", icon: "Plane" },
  { id: "pertanian", name: "Pertanian", ministry: "Kementerian Pertanian", icon: "Leaf" },
  { id: "perikanan", name: "Perikanan", ministry: "Kementerian KKP", icon: "Fish" },
  { id: "perhubungan", name: "Perhubungan", ministry: "Kementerian Perhubungan", icon: "Truck" },
  { id: "telekomunikasi", name: "Telekomunikasi", ministry: "Kementerian Kominfo", icon: "Wifi" },
  { id: "manufaktur", name: "Manufaktur", ministry: "Kementerian Perindustrian", icon: "Factory" },
  { id: "lingkungan", name: "Lingkungan Hidup", ministry: "Kementerian LHK", icon: "TreePine" },
  { id: "ketenagakerjaan", name: "Ketenagakerjaan", ministry: "Kementerian Ketenagakerjaan", icon: "Users" },
  { id: "hukum", name: "Hukum & Legal", ministry: "Kementerian Hukum & HAM", icon: "Gavel" },
  { id: "keuangan", name: "Keuangan", ministry: "Kementerian Keuangan", icon: "Coins" },
  { id: "perdagangan", name: "Perdagangan", ministry: "Kementerian Perdagangan", icon: "ShoppingCart" },
] as const;

export type IndustryId = typeof industries[number]["id"];

// Mini App Template - Blueprint generik yang bisa dipakai ulang
export interface MiniAppTemplate {
  id: string;
  name: string;
  description: string;
  category: "register" | "checklist" | "assessment" | "tracker" | "vault" | "simulator" | "declaration";
  icon: string;
  features: string[];
  applicableDomains: DomainId[];
  applicableIndustries: IndustryId[] | "all";
}

// Mini App Instance - Implementasi spesifik dari template
export interface MiniAppInstance {
  id: string;
  templateId: string;
  name: string;
  description: string;
  industryId: IndustryId;
  domainId: DomainId;
  icon: string;
  route: string;
  status: "active" | "coming-soon" | "beta";
  tags: string[];
}

// Catalog of Mini App Templates
export const miniAppTemplates: MiniAppTemplate[] = [
  {
    id: "risk-register",
    name: "Risk Register",
    description: "Identifikasi dan kelola risiko dengan matriks likelihood x impact",
    category: "register",
    icon: "AlertTriangle",
    features: ["Matriks risiko", "Kalkulasi otomatis", "Tracking mitigasi"],
    applicableDomains: ["sertifikasi", "operasional"],
    applicableIndustries: "all",
  },
  {
    id: "checklist",
    name: "Checklist & Readiness",
    description: "Tracking kesiapan dengan checklist terstruktur",
    category: "checklist",
    icon: "CheckSquare",
    features: ["Progress tracking", "Evidence upload", "Status per item"],
    applicableDomains: ["legalitas", "perijinan", "sertifikasi", "tender", "operasional"],
    applicableIndustries: "all",
  },
  {
    id: "document-tracker",
    name: "Document Tracker",
    description: "Kelola dokumen dengan tracking versi dan expiry",
    category: "tracker",
    icon: "FileText",
    features: ["Version control", "Expiry reminder", "Owner assignment"],
    applicableDomains: ["legalitas", "perijinan", "sertifikasi"],
    applicableIndustries: "all",
  },
  {
    id: "assessment",
    name: "Assessment & Scoring",
    description: "Penilaian dengan scoring multidimensi",
    category: "assessment",
    icon: "ClipboardCheck",
    features: ["Multi-dimensi", "Visualisasi radar", "Rekomendasi"],
    applicableDomains: ["sertifikasi", "tender", "operasional"],
    applicableIndustries: "all",
  },
  {
    id: "declaration",
    name: "Declaration & Approval",
    description: "Deklarasi dengan workflow approval",
    category: "declaration",
    icon: "FileSignature",
    features: ["Digital signature", "Approval workflow", "Audit trail"],
    applicableDomains: ["legalitas", "sertifikasi", "operasional"],
    applicableIndustries: "all",
  },
  {
    id: "evidence-vault",
    name: "Evidence Vault",
    description: "Penyimpanan bukti terstruktur per kategori",
    category: "vault",
    icon: "FolderLock",
    features: ["Kategorisasi", "Upload file", "Tagging"],
    applicableDomains: ["legalitas", "perijinan", "sertifikasi", "tender"],
    applicableIndustries: "all",
  },
  {
    id: "simulator",
    name: "Simulator & Training",
    description: "Simulasi skenario untuk pelatihan",
    category: "simulator",
    icon: "Gamepad2",
    features: ["Skenario interaktif", "Feedback", "Scoring"],
    applicableDomains: ["sertifikasi", "operasional"],
    applicableIndustries: "all",
  },
];

// Sample Mini App Instances - SMAP & PANCEK sebagai sample ManajemenISO
export const miniAppInstances: MiniAppInstance[] = [
  // ManajemenISO - Sertifikasi Domain
  {
    id: "smap-risk-register",
    templateId: "risk-register",
    name: "Risk Register SMAP",
    description: "Identifikasi risiko penyuapan ISO 37001",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "AlertTriangle",
    route: "/dashboard/risk-register",
    status: "active",
    tags: ["ISO 37001", "Anti Penyuapan"],
  },
  {
    id: "smap-coi",
    templateId: "declaration",
    name: "COI Declaration",
    description: "Deklarasi benturan kepentingan",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "UserX",
    route: "/dashboard/coi",
    status: "active",
    tags: ["ISO 37001", "Conflict of Interest"],
  },
  {
    id: "smap-gratifikasi",
    templateId: "declaration",
    name: "Gratifikasi Log",
    description: "Pencatatan hadiah dan gratifikasi",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "Gift",
    route: "/dashboard/gratifikasi",
    status: "active",
    tags: ["ISO 37001", "Gratifikasi"],
  },
  {
    id: "smap-third-party",
    templateId: "assessment",
    name: "Third Party Due Diligence",
    description: "Screening vendor dan mitra bisnis",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "Users",
    route: "/dashboard/third-party",
    status: "active",
    tags: ["ISO 37001", "Due Diligence"],
  },
  {
    id: "smap-evidence",
    templateId: "evidence-vault",
    name: "Evidence Vault SMAP",
    description: "Penyimpanan bukti per klausul ISO 37001",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "FolderLock",
    route: "/dashboard/evidence",
    status: "active",
    tags: ["ISO 37001", "Bukti Audit"],
  },
  // ManajemenISO - Operasional Domain (PANCEK)
  {
    id: "pancek-pre-decision",
    templateId: "checklist",
    name: "Pre-Decision Checklist",
    description: "5 pertanyaan kunci sebelum keputusan berisiko",
    industryId: "manajemen-iso",
    domainId: "operasional",
    icon: "CheckCircle",
    route: "/dashboard/pre-decision",
    status: "active",
    tags: ["PANCEK", "Decision Making"],
  },
  {
    id: "pancek-raci",
    templateId: "tracker",
    name: "RACI Tracker",
    description: "Pemetaan tanggung jawab dengan matriks RACI",
    industryId: "manajemen-iso",
    domainId: "operasional",
    icon: "LayoutGrid",
    route: "/dashboard/raci",
    status: "active",
    tags: ["PANCEK", "Responsibility"],
  },
  {
    id: "pancek-ethical",
    templateId: "simulator",
    name: "Ethical Simulator",
    description: "Simulasi skenario dilema etika",
    industryId: "manajemen-iso",
    domainId: "operasional",
    icon: "Lightbulb",
    route: "/dashboard/ethical",
    status: "active",
    tags: ["PANCEK", "Ethics"],
  },
  {
    id: "pancek-policy",
    templateId: "declaration",
    name: "Policy Acknowledgement",
    description: "Tanda tangan digital untuk kebijakan",
    industryId: "manajemen-iso",
    domainId: "operasional",
    icon: "FileCheck",
    route: "/dashboard/policy",
    status: "active",
    tags: ["PANCEK", "Policy"],
  },
  {
    id: "pancek-scorecard",
    templateId: "assessment",
    name: "PANCEK Scorecard",
    description: "Assessment maturity level 6 dimensi",
    industryId: "manajemen-iso",
    domainId: "operasional",
    icon: "BarChart3",
    route: "/dashboard/scorecard",
    status: "active",
    tags: ["PANCEK", "Maturity"],
  },
  // ManajemenISO - Siap Audit (Sertifikasi domain)
  {
    id: "siap-dokumen",
    templateId: "document-tracker",
    name: "Siap Dokumen SMAP",
    description: "Kelengkapan dokumen ISO 37001",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "FileStack",
    route: "/dashboard/siap-dokumen",
    status: "active",
    tags: ["ISO 37001", "Audit Readiness"],
  },
  {
    id: "siap-internal-audit",
    templateId: "checklist",
    name: "Siap Internal Audit",
    description: "Persiapan audit internal SMAP",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "ClipboardCheck",
    route: "/dashboard/siap-internal-audit",
    status: "active",
    tags: ["ISO 37001", "Internal Audit"],
  },
  {
    id: "siap-eksternal-audit",
    templateId: "checklist",
    name: "Siap Eksternal Audit",
    description: "Persiapan audit sertifikasi",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "Award",
    route: "/dashboard/siap-eksternal-audit",
    status: "active",
    tags: ["ISO 37001", "Certification"],
  },
  {
    id: "siap-surveillance",
    templateId: "checklist",
    name: "Siap Surveillance",
    description: "Surveillance dan perpanjangan sertifikat",
    industryId: "manajemen-iso",
    domainId: "sertifikasi",
    icon: "RefreshCw",
    route: "/dashboard/siap-surveillance",
    status: "active",
    tags: ["ISO 37001", "Surveillance"],
  },
  // Sample Coming Soon - Konstruksi
  {
    id: "konstruksi-sbu",
    templateId: "document-tracker",
    name: "Kelengkapan SBU",
    description: "Dokumen Sertifikat Badan Usaha Konstruksi",
    industryId: "konstruksi",
    domainId: "legalitas",
    icon: "Building2",
    route: "/coming-soon",
    status: "coming-soon",
    tags: ["PUPR", "SBU"],
  },
  {
    id: "konstruksi-tender",
    templateId: "checklist",
    name: "Siap Tender LPSE",
    description: "Persiapan tender pengadaan pemerintah",
    industryId: "konstruksi",
    domainId: "tender",
    icon: "Briefcase",
    route: "/coming-soon",
    status: "coming-soon",
    tags: ["LPSE", "E-Procurement"],
  },
  {
    id: "konstruksi-k3",
    templateId: "checklist",
    name: "SMK3 Readiness",
    description: "Kesiapan Sistem Manajemen K3",
    industryId: "konstruksi",
    domainId: "sertifikasi",
    icon: "HardHat",
    route: "/coming-soon",
    status: "coming-soon",
    tags: ["SMK3", "ISO 45001"],
  },
  // Sample Coming Soon - Kesehatan
  {
    id: "kesehatan-akreditasi",
    templateId: "checklist",
    name: "Siap Akreditasi RS",
    description: "Persiapan akreditasi rumah sakit",
    industryId: "kesehatan",
    domainId: "sertifikasi",
    icon: "Hospital",
    route: "/coming-soon",
    status: "coming-soon",
    tags: ["KARS", "Akreditasi"],
  },
  {
    id: "kesehatan-sip",
    templateId: "document-tracker",
    name: "Kelengkapan SIP/STR",
    description: "Tracking Surat Izin Praktik dan STR",
    industryId: "kesehatan",
    domainId: "perijinan",
    icon: "Stethoscope",
    route: "/coming-soon",
    status: "coming-soon",
    tags: ["SIP", "STR"],
  },
];

// ============ SMAP APPS ============

// 1. Risk Register SMAP
export interface Risk {
  id: string;
  name: string;
  description: string;
  category: "operasional" | "keuangan" | "reputasi" | "hukum" | "strategis";
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  riskScore: number;
  riskLevel: "rendah" | "sedang" | "tinggi" | "sangat-tinggi";
  mitigation: string;
  owner: string;
  status: "open" | "mitigated" | "closed";
  createdAt: string;
}

export const insertRiskSchema = z.object({
  name: z.string().min(1, "Nama risiko harus diisi"),
  description: z.string().min(1, "Deskripsi harus diisi"),
  category: z.enum(["operasional", "keuangan", "reputasi", "hukum", "strategis"]),
  likelihood: z.number().min(1).max(5),
  impact: z.number().min(1).max(5),
  mitigation: z.string(),
  owner: z.string().min(1, "Penanggung jawab harus diisi"),
});

export type InsertRisk = z.infer<typeof insertRiskSchema>;

// 2. COI Declaration
export interface COI {
  id: string;
  declarantName: string;
  declarantPosition: string;
  relatedParty: string;
  relationship: string;
  conflictNature: string;
  status: "pending" | "approved" | "rejected";
  approverNotes: string;
  createdAt: string;
}

export const insertCOISchema = z.object({
  declarantName: z.string().min(1, "Nama harus diisi"),
  declarantPosition: z.string().min(1, "Jabatan harus diisi"),
  relatedParty: z.string().min(1, "Pihak terkait harus diisi"),
  relationship: z.string().min(1, "Hubungan harus diisi"),
  conflictNature: z.string().min(1, "Sifat konflik harus diisi"),
});

export type InsertCOI = z.infer<typeof insertCOISchema>;

// 3. Gratifikasi Log
export interface Gratifikasi {
  id: string;
  type: "diterima" | "diberikan";
  giverReceiver: string;
  itemDescription: string;
  estimatedValue: number;
  occasion: string;
  action: "diterima" | "ditolak" | "dilaporkan";
  status: "pending" | "approved" | "rejected";
  notes: string;
  createdAt: string;
}

export const insertGratifikasiSchema = z.object({
  type: z.enum(["diterima", "diberikan"]),
  giverReceiver: z.string().min(1, "Pemberi/penerima harus diisi"),
  itemDescription: z.string().min(1, "Deskripsi harus diisi"),
  estimatedValue: z.number().min(0, "Nilai harus positif"),
  occasion: z.string().min(1, "Acara/kesempatan harus diisi"),
  action: z.enum(["diterima", "ditolak", "dilaporkan"]),
  notes: z.string(),
});

export type InsertGratifikasi = z.infer<typeof insertGratifikasiSchema>;

// 4. Third Party Due Diligence
export interface ThirdParty {
  id: string;
  companyName: string;
  companyType: "vendor" | "kontraktor" | "mitra" | "agen";
  registrationNumber: string;
  country: string;
  riskCategory: "low" | "medium" | "high";
  screeningStatus: "pending" | "passed" | "flagged" | "rejected";
  ownershipScore: number;
  reputationScore: number;
  complianceScore: number;
  overallScore: number;
  notes: string;
  createdAt: string;
}

export const insertThirdPartySchema = z.object({
  companyName: z.string().min(1, "Nama perusahaan harus diisi"),
  companyType: z.enum(["vendor", "kontraktor", "mitra", "agen"]),
  registrationNumber: z.string(),
  country: z.string().min(1, "Negara harus diisi"),
  ownershipScore: z.number().min(0).max(100),
  reputationScore: z.number().min(0).max(100),
  complianceScore: z.number().min(0).max(100),
  notes: z.string(),
});

export type InsertThirdParty = z.infer<typeof insertThirdPartySchema>;

// 5. Evidence Vault
export interface Evidence {
  id: string;
  title: string;
  description: string;
  clause: string;
  evidenceType: "dokumen" | "rekaman" | "foto" | "video" | "lainnya";
  fileName: string;
  fileSize: string;
  uploadedBy: string;
  tags: string[];
  createdAt: string;
}

export const insertEvidenceSchema = z.object({
  title: z.string().min(1, "Judul harus diisi"),
  description: z.string(),
  clause: z.string().min(1, "Klausul harus diisi"),
  evidenceType: z.enum(["dokumen", "rekaman", "foto", "video", "lainnya"]),
  fileName: z.string(),
  fileSize: z.string(),
  uploadedBy: z.string(),
  tags: z.array(z.string()),
});

export type InsertEvidence = z.infer<typeof insertEvidenceSchema>;

// ============ PANCEK APPS ============

// 6. Pre-Decision Checklist (P - Pencegahan)
export interface PreDecision {
  id: string;
  decisionTitle: string;
  decisionContext: string;
  q1Legal: boolean;
  q2Ethical: boolean;
  q3Transparent: boolean;
  q4Documented: boolean;
  q5Reversible: boolean;
  allPassed: boolean;
  decision: "proceed" | "stop" | "escalate";
  notes: string;
  createdAt: string;
}

export const insertPreDecisionSchema = z.object({
  decisionTitle: z.string().min(1, "Judul keputusan harus diisi"),
  decisionContext: z.string().min(1, "Konteks harus diisi"),
  q1Legal: z.boolean(),
  q2Ethical: z.boolean(),
  q3Transparent: z.boolean(),
  q4Documented: z.boolean(),
  q5Reversible: z.boolean(),
  decision: z.enum(["proceed", "stop", "escalate"]),
  notes: z.string(),
});

export type InsertPreDecision = z.infer<typeof insertPreDecisionSchema>;

// 7. RACI Tracker (A - Akuntabilitas)
export interface RACITask {
  id: string;
  taskName: string;
  description: string;
  responsible: string;
  accountable: string;
  consulted: string[];
  informed: string[];
  dueDate: string;
  status: "not-started" | "in-progress" | "completed" | "overdue";
  createdAt: string;
}

export const insertRACITaskSchema = z.object({
  taskName: z.string().min(1, "Nama tugas harus diisi"),
  description: z.string(),
  responsible: z.string().min(1, "Responsible harus diisi"),
  accountable: z.string().min(1, "Accountable harus diisi"),
  consulted: z.array(z.string()),
  informed: z.array(z.string()),
  dueDate: z.string(),
});

export type InsertRACITask = z.infer<typeof insertRACITaskSchema>;

// 8. Ethical Simulator (N - Nilai Etika)
export interface EthicalScenario {
  id: string;
  title: string;
  scenario: string;
  options: { id: string; text: string; isCorrect: boolean; feedback: string }[];
  difficulty: "mudah" | "sedang" | "sulit";
  category: string;
}

export interface EthicalResponse {
  id: string;
  scenarioId: string;
  userId: string;
  selectedOption: string;
  isCorrect: boolean;
  timeTaken: number;
  createdAt: string;
}

export const insertEthicalResponseSchema = z.object({
  scenarioId: z.string(),
  userId: z.string(),
  selectedOption: z.string(),
  isCorrect: z.boolean(),
  timeTaken: z.number(),
});

export type InsertEthicalResponse = z.infer<typeof insertEthicalResponseSchema>;

// 9. Policy Acknowledgement (C - Kepatuhan)
export interface Policy {
  id: string;
  title: string;
  version: string;
  summary: string;
  effectiveDate: string;
  category: string;
}

export interface PolicyAcknowledgement {
  id: string;
  policyId: string;
  policyTitle: string;
  userName: string;
  userPosition: string;
  acknowledged: boolean;
  acknowledgedAt: string;
  digitalSignature: string;
}

export const insertPolicyAcknowledgementSchema = z.object({
  policyId: z.string(),
  policyTitle: z.string(),
  userName: z.string().min(1, "Nama harus diisi"),
  userPosition: z.string().min(1, "Jabatan harus diisi"),
  digitalSignature: z.string().min(1, "Tanda tangan harus diisi"),
});

export type InsertPolicyAcknowledgement = z.infer<typeof insertPolicyAcknowledgementSchema>;

// 10. PANCEK Scorecard (K - Keberlanjutan)
export interface PANCEKScore {
  id: string;
  assessmentPeriod: string;
  pencegahan: number;
  akuntabilitas: number;
  nilaiEtika: number;
  kepatuhan: number;
  keberlanjutan: number;
  komunikasi: number;
  overallScore: number;
  maturityLevel: "initial" | "developing" | "defined" | "managed" | "optimized";
  recommendations: string[];
  assessedBy: string;
  createdAt: string;
}

export const insertPANCEKScoreSchema = z.object({
  assessmentPeriod: z.string().min(1, "Periode harus diisi"),
  pencegahan: z.number().min(0).max(100),
  akuntabilitas: z.number().min(0).max(100),
  nilaiEtika: z.number().min(0).max(100),
  kepatuhan: z.number().min(0).max(100),
  keberlanjutan: z.number().min(0).max(100),
  komunikasi: z.number().min(0).max(100),
  recommendations: z.array(z.string()),
  assessedBy: z.string().min(1, "Penilai harus diisi"),
});

export type InsertPANCEKScore = z.infer<typeof insertPANCEKScoreSchema>;

// User type for compatibility
export interface User {
  id: string;
  username: string;
  password: string;
}

export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;

// ============ SIAP AUDIT SMAP APPS ============

// 11. Siap Dokumen SMAP
export interface DocumentItem {
  id: string;
  clause: string;
  clauseTitle: string;
  documentName: string;
  documentType: "kebijakan" | "prosedur" | "instruksi-kerja" | "formulir" | "rekaman";
  status: "belum-ada" | "draft" | "review" | "approved" | "expired";
  version: string;
  owner: string;
  lastUpdated: string;
  expiryDate: string;
  notes: string;
}

export const insertDocumentItemSchema = z.object({
  clause: z.string().min(1, "Klausul harus diisi"),
  clauseTitle: z.string().min(1, "Judul klausul harus diisi"),
  documentName: z.string().min(1, "Nama dokumen harus diisi"),
  documentType: z.enum(["kebijakan", "prosedur", "instruksi-kerja", "formulir", "rekaman"]),
  version: z.string(),
  owner: z.string().min(1, "Owner harus diisi"),
  expiryDate: z.string(),
  notes: z.string(),
});

export type InsertDocumentItem = z.infer<typeof insertDocumentItemSchema>;

// 12. Siap Internal Audit SMAP
export interface InternalAudit {
  id: string;
  auditPeriod: string;
  auditNumber: string;
  auditType: "full" | "partial" | "follow-up";
  scope: string;
  leadAuditor: string;
  auditTeam: string[];
  status: "planned" | "in-progress" | "completed" | "closed";
  plannedDate: string;
  actualDate: string;
  findings: AuditFinding[];
  overallResult: "sesuai" | "observasi" | "ketidaksesuaian-minor" | "ketidaksesuaian-mayor";
  notes: string;
  createdAt: string;
}

export interface AuditFinding {
  id: string;
  clause: string;
  findingType: "conformity" | "observation" | "minor-nc" | "major-nc";
  description: string;
  evidence: string;
  rootCause: string;
  correctiveAction: string;
  responsiblePerson: string;
  dueDate: string;
  status: "open" | "in-progress" | "closed" | "verified";
  closedDate: string;
}

export const insertInternalAuditSchema = z.object({
  auditPeriod: z.string().min(1, "Periode audit harus diisi"),
  auditNumber: z.string().min(1, "Nomor audit harus diisi"),
  auditType: z.enum(["full", "partial", "follow-up"]),
  scope: z.string().min(1, "Lingkup harus diisi"),
  leadAuditor: z.string().min(1, "Lead auditor harus diisi"),
  auditTeam: z.array(z.string()),
  plannedDate: z.string(),
  notes: z.string(),
});

export type InsertInternalAudit = z.infer<typeof insertInternalAuditSchema>;

export const insertAuditFindingSchema = z.object({
  clause: z.string().min(1, "Klausul harus diisi"),
  findingType: z.enum(["conformity", "observation", "minor-nc", "major-nc"]),
  description: z.string().min(1, "Deskripsi harus diisi"),
  evidence: z.string(),
  rootCause: z.string(),
  correctiveAction: z.string(),
  responsiblePerson: z.string(),
  dueDate: z.string(),
});

export type InsertAuditFinding = z.infer<typeof insertAuditFindingSchema>;

// 13. Siap Eksternal Audit/Sertifikasi SMAP
export interface ExternalAudit {
  id: string;
  certificationBody: string;
  auditType: "stage-1" | "stage-2" | "surveillance" | "recertification";
  auditPeriod: string;
  plannedDate: string;
  actualDate: string;
  leadAuditor: string;
  auditTeam: string[];
  status: "preparation" | "scheduled" | "in-progress" | "completed" | "certified";
  preAuditChecklist: PreAuditCheckItem[];
  findings: ExternalFinding[];
  result: "pending" | "passed" | "passed-with-conditions" | "failed";
  certificateNumber: string;
  certificateIssueDate: string;
  certificateExpiryDate: string;
  notes: string;
  createdAt: string;
}

export interface PreAuditCheckItem {
  id: string;
  category: string;
  item: string;
  status: "completed" | "in-progress" | "not-started";
  evidence: string;
  notes: string;
}

export interface ExternalFinding {
  id: string;
  clause: string;
  findingType: "observation" | "minor-nc" | "major-nc";
  description: string;
  auditorName: string;
  correctiveAction: string;
  targetDate: string;
  status: "open" | "submitted" | "accepted" | "closed";
  closedDate: string;
}

export const insertExternalAuditSchema = z.object({
  certificationBody: z.string().min(1, "Lembaga sertifikasi harus diisi"),
  auditType: z.enum(["stage-1", "stage-2", "surveillance", "recertification"]),
  auditPeriod: z.string().min(1, "Periode audit harus diisi"),
  plannedDate: z.string(),
  leadAuditor: z.string(),
  notes: z.string(),
});

export type InsertExternalAudit = z.infer<typeof insertExternalAuditSchema>;

// 14. Siap Surveillance/Perpanjang Sertifikat SMAP
export interface SurveillanceAudit {
  id: string;
  surveillanceNumber: number;
  certificationBody: string;
  certificateNumber: string;
  currentCertExpiryDate: string;
  scheduledDate: string;
  actualDate: string;
  status: "upcoming" | "preparation" | "scheduled" | "completed" | "extended";
  preparationChecklist: SurveillanceCheckItem[];
  changesInScope: string;
  majorChanges: string[];
  continuousImprovements: string[];
  findings: ExternalFinding[];
  result: "pending" | "maintained" | "suspended" | "withdrawn";
  nextSurveillanceDate: string;
  notes: string;
  createdAt: string;
}

export interface SurveillanceCheckItem {
  id: string;
  category: "documents" | "records" | "improvement" | "nc-closure" | "scope-changes";
  item: string;
  status: "completed" | "in-progress" | "not-started" | "not-applicable";
  dueDate: string;
  responsiblePerson: string;
  notes: string;
}

export const insertSurveillanceAuditSchema = z.object({
  surveillanceNumber: z.number().min(1).max(2),
  certificationBody: z.string().min(1, "Lembaga sertifikasi harus diisi"),
  certificateNumber: z.string().min(1, "Nomor sertifikat harus diisi"),
  currentCertExpiryDate: z.string(),
  scheduledDate: z.string(),
  changesInScope: z.string(),
  majorChanges: z.array(z.string()),
  continuousImprovements: z.array(z.string()),
  notes: z.string(),
});

export type InsertSurveillanceAudit = z.infer<typeof insertSurveillanceAuditSchema>;

// ISO 37001 Clauses Reference
export const iso37001Clauses = [
  { clause: "4.1", title: "Memahami organisasi dan konteksnya" },
  { clause: "4.2", title: "Memahami kebutuhan dan harapan pihak berkepentingan" },
  { clause: "4.3", title: "Menentukan ruang lingkup SMAP" },
  { clause: "4.4", title: "Sistem Manajemen Anti Penyuapan" },
  { clause: "4.5", title: "Penilaian risiko penyuapan" },
  { clause: "5.1", title: "Kepemimpinan dan komitmen" },
  { clause: "5.2", title: "Kebijakan anti penyuapan" },
  { clause: "5.3", title: "Peran, tanggung jawab dan wewenang organisasi" },
  { clause: "6.1", title: "Tindakan untuk menangani risiko dan peluang" },
  { clause: "6.2", title: "Sasaran anti penyuapan dan rencana pencapaian" },
  { clause: "7.1", title: "Sumber daya" },
  { clause: "7.2", title: "Kompetensi" },
  { clause: "7.3", title: "Kesadaran dan pelatihan" },
  { clause: "7.4", title: "Komunikasi" },
  { clause: "7.5", title: "Informasi terdokumentasi" },
  { clause: "8.1", title: "Perencanaan dan pengendalian operasional" },
  { clause: "8.2", title: "Uji tuntas (Due diligence)" },
  { clause: "8.3", title: "Pengendalian keuangan" },
  { clause: "8.4", title: "Pengendalian non-keuangan" },
  { clause: "8.5", title: "Penerapan pengendalian anti penyuapan oleh organisasi terkendali dan mitra bisnis" },
  { clause: "8.6", title: "Komitmen anti penyuapan" },
  { clause: "8.7", title: "Hadiah, keramahtamahan, donasi dan manfaat serupa" },
  { clause: "8.8", title: "Mengelola ketidakcukupan pengendalian anti penyuapan" },
  { clause: "8.9", title: "Menyampaikan kekhawatiran" },
  { clause: "8.10", title: "Investigasi dan penanganan penyuapan" },
  { clause: "9.1", title: "Pemantauan, pengukuran, analisis dan evaluasi" },
  { clause: "9.2", title: "Audit internal" },
  { clause: "9.3", title: "Tinjauan manajemen" },
  { clause: "9.4", title: "Tinjauan oleh fungsi kepatuhan anti penyuapan" },
  { clause: "10.1", title: "Ketidaksesuaian dan tindakan korektif" },
  { clause: "10.2", title: "Perbaikan berkelanjutan" },
];

// Dashboard Stats
export interface DashboardStats {
  totalRisks: number;
  highRisks: number;
  pendingCOI: number;
  pendingGratifikasi: number;
  thirdPartyFlagged: number;
  pancekScore: number;
  maturityLevel: string;
}

// Audit Readiness Stats
export interface AuditReadinessStats {
  documentReadiness: number;
  internalAuditStatus: string;
  externalAuditStatus: string;
  surveillanceStatus: string;
  openFindings: number;
  daysToNextAudit: number;
}
