import { z } from "zod";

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
