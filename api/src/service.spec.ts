import { describe, expect, it } from "vitest";
import { InMemoryStore } from "./store.js";
import { seedChallenges, GreenStepsService } from "./service.js";

describe("GreenStepsService", () => {
  it("creates a pledge and applies the selected challenge impact", () => {
    const service = new GreenStepsService(new InMemoryStore(seedChallenges.map((item) => ({ ...item }))));
    const pledge = service.createPledge("Amina", "bike-week", 50);

    expect(pledge.name).toBe("Amina");
    expect(pledge.estimatedImpactKg).toBe(9);
    expect(service.getChallenge("bike-week")?.participants).toBe(1249);
  });

  it("rejects unknown challenges", () => {
    const service = new GreenStepsService();
    expect(() => service.createPledge("Amina", "missing")).toThrow("CHALLENGE_NOT_FOUND");
  });

  it("filters challenges by category and search", () => {
    const service = new GreenStepsService();
    expect(service.listChallenges("energy").length).toBeGreaterThan(0);
    expect(service.listChallenges("all", "cold")).toHaveLength(1);
  });
});
