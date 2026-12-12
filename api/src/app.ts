import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { z } from "zod";
import { GreenStepsService } from "./service.js";

export function createApp(service = new GreenStepsService()) {
  const app = express();
  const allowedOrigin = process.env.CLIENT_ORIGIN;
  app.use(cors(allowedOrigin ? { origin: allowedOrigin } : undefined));
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "GreenSteps API" });
  });

  app.get("/api/challenges", (req, res) => {
    res.json({
      challenges: service.listChallenges(
        typeof req.query.category === "string" ? req.query.category : undefined,
        typeof req.query.search === "string" ? req.query.search : undefined
      )
    });
  });

  app.get("/api/challenges/:id", (req, res) => {
    const challenge = service.getChallenge(req.params.id);
    if (!challenge) return res.status(404).json({ message: "Challenge not found" });
    res.json({ challenge });
  });

  app.post("/api/pledges", (req, res) => {
    const schema = z.object({
      name: z.string().trim().min(1).max(80),
      challengeId: z.string().min(1),
      completionPercent: z.number().min(0).max(100).optional()
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid pledge", issues: parsed.error.issues });

    try {
      const pledge = service.createPledge(parsed.data.name, parsed.data.challengeId, parsed.data.completionPercent);
      res.status(201).json({ pledge });
    } catch (error) {
      if (error instanceof Error && error.message === "CHALLENGE_NOT_FOUND") {
        return res.status(404).json({ message: "Challenge not found" });
      }
      res.status(500).json({ message: "Could not create pledge" });
    }
  });

  app.get("/api/stats", (_req, res) => {
    res.json(service.stats());
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(error);
    res.status(500).json({ message: "Unexpected server error" });
  });

  return app;
}
