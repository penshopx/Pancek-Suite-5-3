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
