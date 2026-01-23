import { randomUUID } from "crypto";
import type {
  Risk, InsertRisk,
  COI, InsertCOI,
  Gratifikasi, InsertGratifikasi,
  ThirdParty, InsertThirdParty,
  Evidence, InsertEvidence,
  PreDecision, InsertPreDecision,
  RACITask, InsertRACITask,
  EthicalScenario, EthicalResponse, InsertEthicalResponse,
  Policy, PolicyAcknowledgement, InsertPolicyAcknowledgement,
  PANCEKScore, InsertPANCEKScore,
  DashboardStats,
} from "@shared/schema";

export interface IStorage {
  // Risk Register
  getRisks(): Promise<Risk[]>;
  getRisk(id: string): Promise<Risk | undefined>;
  createRisk(risk: InsertRisk): Promise<Risk>;
  updateRisk(id: string, risk: Partial<Risk>): Promise<Risk | undefined>;
  deleteRisk(id: string): Promise<boolean>;

  // COI Declaration
  getCOIs(): Promise<COI[]>;
  getCOI(id: string): Promise<COI | undefined>;
  createCOI(coi: InsertCOI): Promise<COI>;
  updateCOI(id: string, coi: Partial<COI>): Promise<COI | undefined>;

  // Gratifikasi Log
  getGratifikasi(): Promise<Gratifikasi[]>;
  createGratifikasi(item: InsertGratifikasi): Promise<Gratifikasi>;
  updateGratifikasi(id: string, item: Partial<Gratifikasi>): Promise<Gratifikasi | undefined>;

  // Third Party Due Diligence
  getThirdParties(): Promise<ThirdParty[]>;
  createThirdParty(party: InsertThirdParty): Promise<ThirdParty>;
  updateThirdParty(id: string, party: Partial<ThirdParty>): Promise<ThirdParty | undefined>;

  // Evidence Vault
  getEvidence(): Promise<Evidence[]>;
  createEvidence(evidence: InsertEvidence): Promise<Evidence>;
  deleteEvidence(id: string): Promise<boolean>;

  // Pre-Decision Checklist
  getPreDecisions(): Promise<PreDecision[]>;
  createPreDecision(decision: InsertPreDecision): Promise<PreDecision>;

  // RACI Tracker
  getRACITasks(): Promise<RACITask[]>;
  createRACITask(task: InsertRACITask): Promise<RACITask>;
  updateRACITask(id: string, task: Partial<RACITask>): Promise<RACITask | undefined>;

  // Ethical Simulator
  getEthicalScenarios(): Promise<EthicalScenario[]>;
  createEthicalResponse(response: InsertEthicalResponse): Promise<EthicalResponse>;
  getEthicalResponses(userId: string): Promise<EthicalResponse[]>;

  // Policy Acknowledgement
  getPolicies(): Promise<Policy[]>;
  getAcknowledgements(): Promise<PolicyAcknowledgement[]>;
  createAcknowledgement(ack: InsertPolicyAcknowledgement): Promise<PolicyAcknowledgement>;

  // PANCEK Scorecard
  getPANCEKScores(): Promise<PANCEKScore[]>;
  createPANCEKScore(score: InsertPANCEKScore): Promise<PANCEKScore>;

  // Dashboard
  getDashboardStats(): Promise<DashboardStats>;
}

function calculateRiskLevel(likelihood: number, impact: number): { score: number; level: Risk["riskLevel"] } {
  const score = likelihood * impact;
  let level: Risk["riskLevel"] = "rendah";
  if (score >= 20) level = "sangat-tinggi";
  else if (score >= 12) level = "tinggi";
  else if (score >= 6) level = "sedang";
  return { score, level };
}

function calculateThirdPartyRisk(scores: { ownership: number; reputation: number; compliance: number }): {
  overall: number;
  risk: ThirdParty["riskCategory"];
  status: ThirdParty["screeningStatus"];
} {
  const overall = Math.round((scores.ownership + scores.reputation + scores.compliance) / 3);
  let risk: ThirdParty["riskCategory"] = "low";
  let status: ThirdParty["screeningStatus"] = "passed";
  
  if (overall < 50) {
    risk = "high";
    status = "rejected";
  } else if (overall < 70) {
    risk = "medium";
    status = "flagged";
  }
  
  return { overall, risk, status };
}

function calculatePANCEKMaturity(score: number): PANCEKScore["maturityLevel"] {
  if (score >= 81) return "optimized";
  if (score >= 61) return "managed";
  if (score >= 41) return "defined";
  if (score >= 21) return "developing";
  return "initial";
}

export class MemStorage implements IStorage {
  private risks: Map<string, Risk> = new Map();
  private cois: Map<string, COI> = new Map();
  private gratifikasi: Map<string, Gratifikasi> = new Map();
  private thirdParties: Map<string, ThirdParty> = new Map();
  private evidence: Map<string, Evidence> = new Map();
  private preDecisions: Map<string, PreDecision> = new Map();
  private raciTasks: Map<string, RACITask> = new Map();
  private ethicalScenarios: EthicalScenario[] = [];
  private ethicalResponses: Map<string, EthicalResponse> = new Map();
  private policies: Policy[] = [];
  private acknowledgements: Map<string, PolicyAcknowledgement> = new Map();
  private pancekScores: Map<string, PANCEKScore> = new Map();

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Risks
    const sampleRisks: Risk[] = [
      {
        id: "risk-1",
        name: "Risiko Korupsi Pengadaan",
        description: "Risiko penyuapan dalam proses pengadaan barang dan jasa",
        category: "operasional",
        likelihood: 4,
        impact: 5,
        riskScore: 20,
        riskLevel: "sangat-tinggi",
        mitigation: "Implementasi e-procurement dan audit berkala",
        owner: "Kepala Pengadaan",
        status: "open",
        createdAt: "2024-01-15",
      },
      {
        id: "risk-2",
        name: "Risiko Suap Perizinan",
        description: "Risiko pemberian suap untuk mempercepat proses perizinan",
        category: "hukum",
        likelihood: 3,
        impact: 4,
        riskScore: 12,
        riskLevel: "tinggi",
        mitigation: "Penggunaan OSS dan dokumentasi lengkap",
        owner: "Legal Manager",
        status: "mitigated",
        createdAt: "2024-01-10",
      },
    ];
    sampleRisks.forEach(r => this.risks.set(r.id, r));

    // Sample COIs
    const sampleCOIs: COI[] = [
      {
        id: "coi-1",
        declarantName: "Ahmad Wijaya",
        declarantPosition: "Manager Pengadaan",
        relatedParty: "PT Mitra Sejahtera",
        relationship: "Saudara kandung adalah direktur",
        conflictNature: "Potensi konflik dalam pemilihan vendor",
        status: "pending",
        approverNotes: "",
        createdAt: "2024-01-20",
      },
    ];
    sampleCOIs.forEach(c => this.cois.set(c.id, c));

    // Sample Ethical Scenarios
    this.ethicalScenarios = [
      {
        id: "scenario-1",
        title: "Permintaan Vendor",
        scenario: "Seorang vendor yang sedang dalam proses tender menawarkan tiket VIP konser senilai Rp 5.000.000 kepada Anda sebagai 'apresiasi'. Apa yang harus Anda lakukan?",
        difficulty: "mudah",
        category: "Gratifikasi",
        options: [
          { id: "a", text: "Menerima tiket karena ini hanya apresiasi biasa", isCorrect: false, feedback: "Ini dapat dianggap sebagai penyuapan karena vendor sedang dalam proses tender." },
          { id: "b", text: "Menolak dengan sopan dan melaporkan ke atasan", isCorrect: true, feedback: "Benar! Menolak dan melaporkan adalah langkah yang tepat untuk menjaga integritas." },
          { id: "c", text: "Menerima tapi tidak mengungkapkan kepada siapapun", isCorrect: false, feedback: "Menyembunyikan hadiah adalah pelanggaran serius terhadap kebijakan anti penyuapan." },
          { id: "d", text: "Meminta agar tiket dikirim ke alamat pribadi", isCorrect: false, feedback: "Ini justru memperburuk situasi dengan mencoba menyembunyikan pemberian." },
        ],
      },
      {
        id: "scenario-2",
        title: "Konflik Kepentingan",
        scenario: "Anda adalah manajer pengadaan dan perusahaan sepupu Anda mengikuti tender. Perusahaan sepupu memiliki penawaran terbaik. Bagaimana Anda bertindak?",
        difficulty: "sedang",
        category: "COI",
        options: [
          { id: "a", text: "Melanjutkan proses karena penawaran terbaik", isCorrect: false, feedback: "Meskipun penawaran terbaik, Anda tetap memiliki konflik kepentingan yang harus diungkapkan." },
          { id: "b", text: "Mengundurkan diri dari proses tender dan melaporkan COI", isCorrect: true, feedback: "Benar! Mengundurkan diri dan melaporkan konflik adalah tindakan yang tepat." },
          { id: "c", text: "Meminta sepupu untuk mengundurkan diri dari tender", isCorrect: false, feedback: "Ini bukan solusi - Anda tetap harus melaporkan konflik kepentingan." },
          { id: "d", text: "Tidak mengungkapkan hubungan karena penawaran memang terbaik", isCorrect: false, feedback: "Tidak mengungkapkan COI adalah pelanggaran serius." },
        ],
      },
    ];

    // Sample Policies
    this.policies = [
      {
        id: "policy-1",
        title: "Kebijakan Anti Penyuapan",
        version: "2.0",
        summary: "Kebijakan perusahaan tentang pencegahan dan penanganan penyuapan sesuai ISO 37001",
        effectiveDate: "2024-01-01",
        category: "Anti-Bribery",
      },
      {
        id: "policy-2",
        title: "Kode Etik Karyawan",
        version: "3.1",
        summary: "Standar perilaku dan etika yang harus dipatuhi seluruh karyawan",
        effectiveDate: "2024-01-01",
        category: "Ethics",
      },
      {
        id: "policy-3",
        title: "Kebijakan Gratifikasi",
        version: "1.5",
        summary: "Aturan tentang penerimaan dan pemberian hadiah serta gratifikasi",
        effectiveDate: "2024-01-01",
        category: "Compliance",
      },
      {
        id: "policy-4",
        title: "Kebijakan Whistleblowing",
        version: "2.2",
        summary: "Prosedur pelaporan pelanggaran dan perlindungan pelapor",
        effectiveDate: "2024-01-01",
        category: "Compliance",
      },
    ];

    // Sample PANCEK Score
    const sampleScore: PANCEKScore = {
      id: "score-1",
      assessmentPeriod: "Q4 2023",
      pencegahan: 75,
      akuntabilitas: 82,
      nilaiEtika: 68,
      kepatuhan: 90,
      keberlanjutan: 72,
      komunikasi: 85,
      overallScore: 79,
      maturityLevel: "managed",
      recommendations: ["Tingkatkan program pelatihan etika", "Perkuat sistem whistleblowing"],
      assessedBy: "Compliance Director",
      createdAt: "2024-01-15",
    };
    this.pancekScores.set(sampleScore.id, sampleScore);
  }

  // Risk Register
  async getRisks(): Promise<Risk[]> {
    return Array.from(this.risks.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getRisk(id: string): Promise<Risk | undefined> {
    return this.risks.get(id);
  }

  async createRisk(input: InsertRisk): Promise<Risk> {
    const id = randomUUID();
    const { score, level } = calculateRiskLevel(input.likelihood, input.impact);
    const risk: Risk = {
      id,
      ...input,
      riskScore: score,
      riskLevel: level,
      status: "open",
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.risks.set(id, risk);
    return risk;
  }

  async updateRisk(id: string, updates: Partial<Risk>): Promise<Risk | undefined> {
    const risk = this.risks.get(id);
    if (!risk) return undefined;
    
    const updated = { ...risk, ...updates };
    if (updates.likelihood !== undefined || updates.impact !== undefined) {
      const { score, level } = calculateRiskLevel(updated.likelihood, updated.impact);
      updated.riskScore = score;
      updated.riskLevel = level;
    }
    this.risks.set(id, updated);
    return updated;
  }

  async deleteRisk(id: string): Promise<boolean> {
    return this.risks.delete(id);
  }

  // COI Declaration
  async getCOIs(): Promise<COI[]> {
    return Array.from(this.cois.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getCOI(id: string): Promise<COI | undefined> {
    return this.cois.get(id);
  }

  async createCOI(input: InsertCOI): Promise<COI> {
    const id = randomUUID();
    const coi: COI = {
      id,
      ...input,
      status: "pending",
      approverNotes: "",
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.cois.set(id, coi);
    return coi;
  }

  async updateCOI(id: string, updates: Partial<COI>): Promise<COI | undefined> {
    const coi = this.cois.get(id);
    if (!coi) return undefined;
    const updated = { ...coi, ...updates };
    this.cois.set(id, updated);
    return updated;
  }

  // Gratifikasi Log
  async getGratifikasi(): Promise<Gratifikasi[]> {
    return Array.from(this.gratifikasi.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createGratifikasi(input: InsertGratifikasi): Promise<Gratifikasi> {
    const id = randomUUID();
    const item: Gratifikasi = {
      id,
      ...input,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.gratifikasi.set(id, item);
    return item;
  }

  async updateGratifikasi(id: string, updates: Partial<Gratifikasi>): Promise<Gratifikasi | undefined> {
    const item = this.gratifikasi.get(id);
    if (!item) return undefined;
    const updated = { ...item, ...updates };
    this.gratifikasi.set(id, updated);
    return updated;
  }

  // Third Party Due Diligence
  async getThirdParties(): Promise<ThirdParty[]> {
    return Array.from(this.thirdParties.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createThirdParty(input: InsertThirdParty): Promise<ThirdParty> {
    const id = randomUUID();
    const { overall, risk, status } = calculateThirdPartyRisk({
      ownership: input.ownershipScore,
      reputation: input.reputationScore,
      compliance: input.complianceScore,
    });
    const party: ThirdParty = {
      id,
      ...input,
      riskCategory: risk,
      screeningStatus: status,
      overallScore: overall,
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.thirdParties.set(id, party);
    return party;
  }

  async updateThirdParty(id: string, updates: Partial<ThirdParty>): Promise<ThirdParty | undefined> {
    const party = this.thirdParties.get(id);
    if (!party) return undefined;
    const updated = { ...party, ...updates };
    this.thirdParties.set(id, updated);
    return updated;
  }

  // Evidence Vault
  async getEvidence(): Promise<Evidence[]> {
    return Array.from(this.evidence.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createEvidence(input: InsertEvidence): Promise<Evidence> {
    const id = randomUUID();
    const evidence: Evidence = {
      id,
      ...input,
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.evidence.set(id, evidence);
    return evidence;
  }

  async deleteEvidence(id: string): Promise<boolean> {
    return this.evidence.delete(id);
  }

  // Pre-Decision Checklist
  async getPreDecisions(): Promise<PreDecision[]> {
    return Array.from(this.preDecisions.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createPreDecision(input: InsertPreDecision): Promise<PreDecision> {
    const id = randomUUID();
    const allPassed = input.q1Legal && input.q2Ethical && input.q3Transparent && input.q4Documented && input.q5Reversible;
    const decision: PreDecision = {
      id,
      ...input,
      allPassed,
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.preDecisions.set(id, decision);
    return decision;
  }

  // RACI Tracker
  async getRACITasks(): Promise<RACITask[]> {
    return Array.from(this.raciTasks.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createRACITask(input: InsertRACITask): Promise<RACITask> {
    const id = randomUUID();
    const task: RACITask = {
      id,
      ...input,
      status: "not-started",
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.raciTasks.set(id, task);
    return task;
  }

  async updateRACITask(id: string, updates: Partial<RACITask>): Promise<RACITask | undefined> {
    const task = this.raciTasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...updates };
    this.raciTasks.set(id, updated);
    return updated;
  }

  // Ethical Simulator
  async getEthicalScenarios(): Promise<EthicalScenario[]> {
    return this.ethicalScenarios;
  }

  async createEthicalResponse(input: InsertEthicalResponse): Promise<EthicalResponse> {
    const id = randomUUID();
    const response: EthicalResponse = {
      id,
      ...input,
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.ethicalResponses.set(id, response);
    return response;
  }

  async getEthicalResponses(userId: string): Promise<EthicalResponse[]> {
    return Array.from(this.ethicalResponses.values())
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Policy Acknowledgement
  async getPolicies(): Promise<Policy[]> {
    return this.policies;
  }

  async getAcknowledgements(): Promise<PolicyAcknowledgement[]> {
    return Array.from(this.acknowledgements.values()).sort((a, b) => 
      new Date(b.acknowledgedAt).getTime() - new Date(a.acknowledgedAt).getTime()
    );
  }

  async createAcknowledgement(input: InsertPolicyAcknowledgement): Promise<PolicyAcknowledgement> {
    const id = randomUUID();
    const initials = input.userName.split(" ").map(n => n[0]).join("").toUpperCase();
    const ack: PolicyAcknowledgement = {
      id,
      ...input,
      acknowledged: true,
      acknowledgedAt: new Date().toISOString().split("T")[0],
      digitalSignature: `${initials}-${new Date().getFullYear()}-${String(this.acknowledgements.size + 1).padStart(3, "0")}`,
    };
    this.acknowledgements.set(id, ack);
    return ack;
  }

  // PANCEK Scorecard
  async getPANCEKScores(): Promise<PANCEKScore[]> {
    return Array.from(this.pancekScores.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createPANCEKScore(input: InsertPANCEKScore): Promise<PANCEKScore> {
    const id = randomUUID();
    const overallScore = Math.round(
      (input.pencegahan + input.akuntabilitas + input.nilaiEtika + input.kepatuhan + input.keberlanjutan + input.komunikasi) / 6
    );
    const score: PANCEKScore = {
      id,
      ...input,
      overallScore,
      maturityLevel: calculatePANCEKMaturity(overallScore),
      createdAt: new Date().toISOString().split("T")[0],
    };
    this.pancekScores.set(id, score);
    return score;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    const risks = Array.from(this.risks.values());
    const cois = Array.from(this.cois.values());
    const gratifikasi = Array.from(this.gratifikasi.values());
    const thirdParties = Array.from(this.thirdParties.values());
    const pancekScores = Array.from(this.pancekScores.values());

    const latestScore = pancekScores.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )[0];

    return {
      totalRisks: risks.length,
      highRisks: risks.filter(r => r.riskLevel === "tinggi" || r.riskLevel === "sangat-tinggi").length,
      pendingCOI: cois.filter(c => c.status === "pending").length,
      pendingGratifikasi: gratifikasi.filter(g => g.status === "pending").length,
      thirdPartyFlagged: thirdParties.filter(t => t.screeningStatus === "flagged").length,
      pancekScore: latestScore?.overallScore || 0,
      maturityLevel: latestScore?.maturityLevel || "initial",
    };
  }
}

export const storage = new MemStorage();
