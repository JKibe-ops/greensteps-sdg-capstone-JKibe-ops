import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("GreenSteps API", () => {
  const app = createApp();

  it("returns service health", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("lists and retrieves challenges", async () => {
    const list = await request(app).get("/api/challenges?category=transport");
    expect(list.status).toBe(200);
    expect(list.body.challenges.length).toBeGreaterThan(0);

    const detail = await request(app).get("/api/challenges/bike-week");
    expect(detail.status).toBe(200);
    expect(detail.body.challenge.title).toBe("Bike for a week");
  });

  it("validates and creates a pledge", async () => {
    const invalid = await request(app).post("/api/pledges").send({ name: "", challengeId: "bike-week" });
    expect(invalid.status).toBe(400);

    const valid = await request(app).post("/api/pledges").send({
      name: "Amina",
      challengeId: "bike-week",
      completionPercent: 100
    });
    expect(valid.status).toBe(201);
    expect(valid.body.pledge.estimatedImpactKg).toBe(18);
  });

  it("returns 404 for an unknown challenge", async () => {
    const response = await request(app).get("/api/challenges/not-real");
    expect(response.status).toBe(404);
  });
});
