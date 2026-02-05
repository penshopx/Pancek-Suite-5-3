import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { registerPaymentRoutes } from "./payment";
import OpenAI from "openai";
import {
  insertRiskSchema,
  insertCOISchema,
  insertGratifikasiSchema,
  insertThirdPartySchema,
  insertEvidenceSchema,
  insertPreDecisionSchema,
  insertRACITaskSchema,
  insertEthicalResponseSchema,
  insertPolicyAcknowledgementSchema,
  insertPANCEKScoreSchema,
} from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth (must be before other routes)
  await setupAuth(app);
  registerAuthRoutes(app);
  
  // Register payment routes
  registerPaymentRoutes(app);

  // Chat widget API for chatbot
  app.post("/api/chat/widget", async (req, res) => {
    try {
      const { message, systemPrompt, history = [] } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const messages = [
        { role: "system" as const, content: systemPrompt || "Kamu adalah asisten platform yang membantu pengguna." },
        ...history.map((m: { role: string; content: string }) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
        { role: "user" as const, content: message },
      ];

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      const stream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        stream: true,
        max_tokens: 1024,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error("Chat widget error:", error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to process message" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to process message" });
      }
    }
  });

  // Dashboard
  app.get("/api/dashboard/stats", async (_req, res) => {
    const stats = await storage.getDashboardStats();
    res.json(stats);
  });

  // ============ SMAP APPS ============

  // Risk Register
  app.get("/api/risks", async (_req, res) => {
    const risks = await storage.getRisks();
    res.json(risks);
  });

  app.get("/api/risks/:id", async (req, res) => {
    const risk = await storage.getRisk(req.params.id);
    if (!risk) return res.status(404).json({ error: "Risk not found" });
    res.json(risk);
  });

  app.post("/api/risks", async (req, res) => {
    const result = insertRiskSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const risk = await storage.createRisk(result.data);
    res.status(201).json(risk);
  });

  app.patch("/api/risks/:id", async (req, res) => {
    const risk = await storage.updateRisk(req.params.id, req.body);
    if (!risk) return res.status(404).json({ error: "Risk not found" });
    res.json(risk);
  });

  app.delete("/api/risks/:id", async (req, res) => {
    const deleted = await storage.deleteRisk(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Risk not found" });
    res.status(204).send();
  });

  // COI Declaration
  app.get("/api/cois", async (_req, res) => {
    const cois = await storage.getCOIs();
    res.json(cois);
  });

  app.post("/api/cois", async (req, res) => {
    const result = insertCOISchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const coi = await storage.createCOI(result.data);
    res.status(201).json(coi);
  });

  app.patch("/api/cois/:id", async (req, res) => {
    const coi = await storage.updateCOI(req.params.id, req.body);
    if (!coi) return res.status(404).json({ error: "COI not found" });
    res.json(coi);
  });

  // Gratifikasi Log
  app.get("/api/gratifikasi", async (_req, res) => {
    const items = await storage.getGratifikasi();
    res.json(items);
  });

  app.post("/api/gratifikasi", async (req, res) => {
    const result = insertGratifikasiSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const item = await storage.createGratifikasi(result.data);
    res.status(201).json(item);
  });

  app.patch("/api/gratifikasi/:id", async (req, res) => {
    const item = await storage.updateGratifikasi(req.params.id, req.body);
    if (!item) return res.status(404).json({ error: "Gratifikasi not found" });
    res.json(item);
  });

  // Third Party Due Diligence
  app.get("/api/third-parties", async (_req, res) => {
    const parties = await storage.getThirdParties();
    res.json(parties);
  });

  app.post("/api/third-parties", async (req, res) => {
    const result = insertThirdPartySchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const party = await storage.createThirdParty(result.data);
    res.status(201).json(party);
  });

  app.patch("/api/third-parties/:id", async (req, res) => {
    const party = await storage.updateThirdParty(req.params.id, req.body);
    if (!party) return res.status(404).json({ error: "Third party not found" });
    res.json(party);
  });

  // Evidence Vault
  app.get("/api/evidence", async (_req, res) => {
    const evidence = await storage.getEvidence();
    res.json(evidence);
  });

  app.post("/api/evidence", async (req, res) => {
    const result = insertEvidenceSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const item = await storage.createEvidence(result.data);
    res.status(201).json(item);
  });

  app.delete("/api/evidence/:id", async (req, res) => {
    const deleted = await storage.deleteEvidence(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Evidence not found" });
    res.status(204).send();
  });

  // ============ PANCEK APPS ============

  // Pre-Decision Checklist
  app.get("/api/pre-decisions", async (_req, res) => {
    const decisions = await storage.getPreDecisions();
    res.json(decisions);
  });

  app.post("/api/pre-decisions", async (req, res) => {
    const result = insertPreDecisionSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const decision = await storage.createPreDecision(result.data);
    res.status(201).json(decision);
  });

  // RACI Tracker
  app.get("/api/raci-tasks", async (_req, res) => {
    const tasks = await storage.getRACITasks();
    res.json(tasks);
  });

  app.post("/api/raci-tasks", async (req, res) => {
    const result = insertRACITaskSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const task = await storage.createRACITask(result.data);
    res.status(201).json(task);
  });

  app.patch("/api/raci-tasks/:id", async (req, res) => {
    const task = await storage.updateRACITask(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  });

  // Ethical Simulator
  app.get("/api/ethical-scenarios", async (_req, res) => {
    const scenarios = await storage.getEthicalScenarios();
    res.json(scenarios);
  });

  app.post("/api/ethical-responses", async (req, res) => {
    const result = insertEthicalResponseSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const response = await storage.createEthicalResponse(result.data);
    res.status(201).json(response);
  });

  app.get("/api/ethical-responses/:userId", async (req, res) => {
    const responses = await storage.getEthicalResponses(req.params.userId);
    res.json(responses);
  });

  // Policy Acknowledgement
  app.get("/api/policies", async (_req, res) => {
    const policies = await storage.getPolicies();
    res.json(policies);
  });

  app.get("/api/acknowledgements", async (_req, res) => {
    const acks = await storage.getAcknowledgements();
    res.json(acks);
  });

  app.post("/api/acknowledgements", async (req, res) => {
    const result = insertPolicyAcknowledgementSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const ack = await storage.createAcknowledgement(result.data);
    res.status(201).json(ack);
  });

  // PANCEK Scorecard
  app.get("/api/pancek-scores", async (_req, res) => {
    const scores = await storage.getPANCEKScores();
    res.json(scores);
  });

  app.post("/api/pancek-scores", async (req, res) => {
    const result = insertPANCEKScoreSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    const score = await storage.createPANCEKScore(result.data);
    res.status(201).json(score);
  });

  return httpServer;
}
